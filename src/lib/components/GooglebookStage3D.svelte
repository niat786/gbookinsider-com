<script lang="ts">
	import { onMount } from 'svelte';
	import type { GooglebookModel } from '#lib/data/googlebooks.js';

	interface Props {
		model: GooglebookModel;
		theme: 'light' | 'dark';
	}

	let { model, theme }: Props = $props();

	let stageContainer: HTMLDivElement | undefined = $state();
	let canvasEl: HTMLCanvasElement | undefined = $state();
	let webglReady = $state(false);

	// Reactive references updated by props for the Three.js scene
	let updateSceneColors: ((m: GooglebookModel, t: 'light' | 'dark') => void) | null = null;
	let targetRotY = -0.32;
	let targetRotX = 0.22;
	let isDragging = false;
	let lastPointerX = 0;
	let lastPointerY = 0;

	$effect(() => {
		if (updateSceneColors) {
			updateSceneColors(model, theme);
		}
	});

	onMount(() => {
		if (!stageContainer || !canvasEl) return;

		let disposed = false;
		let animFrameId = 0;
		let isRunning = false;
		let cleanupThree: (() => void) | null = null;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		async function initThree() {
			try {
				const THREE = await import('three');
				if (disposed || !canvasEl || !stageContainer) return;

				const renderer = new THREE.WebGLRenderer({
					canvas: canvasEl,
					antialias: true,
					alpha: true,
					powerPreference: 'high-performance'
				});
				renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

				const scene = new THREE.Scene();
				const camera = new THREE.PerspectiveCamera(32, 16 / 10, 0.1, 100);
				camera.position.set(0, 1.35, 5.1);
				camera.lookAt(0, 0.15, 0);

				// Studio Liquid Glass lighting
				const ambient = new THREE.AmbientLight(0xffffff, 1.15);
				scene.add(ambient);

				const keyLight = new THREE.DirectionalLight(0xeef6ff, 2.2);
				keyLight.position.set(4, 6, 5);
				scene.add(keyLight);

				const rimLight = new THREE.DirectionalLight(0x4285f4, 1.4);
				rimLight.position.set(-5, 3, -3);
				scene.add(rimLight);

				const fillLight = new THREE.PointLight(0x00b4d8, 1.6, 12);
				fillLight.position.set(2.5, 0.8, 3.2);
				scene.add(fillLight);

				const laptopGroup = new THREE.Group();
				scene.add(laptopGroup);

				// Anodized aluminum chassis materials
				const bodyMat = new THREE.MeshPhysicalMaterial({
					color: new THREE.Color(model.chassisColor),
					metalness: 0.72,
					roughness: 0.24,
					clearcoat: 0.55,
					clearcoatRoughness: 0.18
				});

				const deckDarkMat = new THREE.MeshStandardMaterial({
					color: 0x161f2e,
					metalness: 0.25,
					roughness: 0.58
				});

				const glassScreenMat = new THREE.MeshPhysicalMaterial({
					color: 0x0b1424,
					metalness: 0.1,
					roughness: 0.08,
					clearcoat: 1.0,
					clearcoatRoughness: 0.06,
					emissive: new THREE.Color(model.screenAccent),
					emissiveIntensity: 0.22
				});

				const glowBarMat = new THREE.MeshStandardMaterial({
					color: new THREE.Color(model.screenAccent),
					emissive: new THREE.Color(model.screenAccent),
					emissiveIntensity: 1.8,
					roughness: 0.1
				});

				// Base chassis
				const baseGeo = new THREE.BoxGeometry(2.85, 0.085, 1.92);
				const baseMesh = new THREE.Mesh(baseGeo, bodyMat);
				baseMesh.position.set(0, -0.35, 0.15);
				laptopGroup.add(baseMesh);

				// Recessed keyboard deck
				const kbGeo = new THREE.BoxGeometry(2.42, 0.015, 0.96);
				const kbMesh = new THREE.Mesh(kbGeo, deckDarkMat);
				kbMesh.position.set(0, -0.302, -0.05);
				laptopGroup.add(kbMesh);

				// Gorilla Glass haptic trackpad
				const tpGeo = new THREE.BoxGeometry(0.92, 0.012, 0.56);
				const tpMat = new THREE.MeshPhysicalMaterial({
					color: 0x9fb0c7,
					metalness: 0.3,
					roughness: 0.12,
					clearcoat: 0.9
				});
				const tpMesh = new THREE.Mesh(tpGeo, tpMat);
				tpMesh.position.set(0, -0.301, 0.74);
				laptopGroup.add(tpMesh);

				// Signature Googlebook Glow Bar along front lip
				const glowGeo = new THREE.BoxGeometry(1.15, 0.022, 0.025);
				const glowMesh = new THREE.Mesh(glowGeo, glowBarMat);
				glowMesh.position.set(0, -0.345, 1.115);
				laptopGroup.add(glowMesh);

				// Lid pivot assembly
				const lidPivot = new THREE.Group();
				lidPivot.position.set(0, -0.31, -0.78);
				lidPivot.rotation.x = -0.26;
				laptopGroup.add(lidPivot);

				const lidBackGeo = new THREE.BoxGeometry(2.85, 1.84, 0.055);
				const lidBack = new THREE.Mesh(lidBackGeo, bodyMat);
				lidBack.position.set(0, 0.92, 0);
				lidPivot.add(lidBack);

				// Edge-to-edge OLED screen
				const screenGeo = new THREE.PlaneGeometry(2.68, 1.66);
				const screenMesh = new THREE.Mesh(screenGeo, glassScreenMat);
				screenMesh.position.set(0, 0.93, 0.031);
				lidPivot.add(screenMesh);

				// Subtle translucent Liquid Glass floating card accent on screen
				const uiPaneGeo = new THREE.PlaneGeometry(1.25, 0.78);
				const uiPaneMat = new THREE.MeshPhysicalMaterial({
					color: 0xffffff,
					transparent: true,
					opacity: 0.22,
					roughness: 0.05,
					metalness: 0.1,
					clearcoat: 1.0
				});
				const uiPane = new THREE.Mesh(uiPaneGeo, uiPaneMat);
				uiPane.position.set(-0.46, 0.96, 0.042);
				lidPivot.add(uiPane);

				const uiPane2 = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.78), uiPaneMat);
				uiPane2.position.set(0.68, 0.96, 0.042);
				lidPivot.add(uiPane2);

				// Dedicated G-key highlight dot
				const gKeyGeo = new THREE.BoxGeometry(0.11, 0.02, 0.11);
				const gKeyMesh = new THREE.Mesh(gKeyGeo, glowBarMat);
				gKeyMesh.position.set(-0.98, -0.295, 0.32);
				laptopGroup.add(gKeyMesh);

				laptopGroup.rotation.set(targetRotX, targetRotY, 0);

				updateSceneColors = (nextModel, nextTheme) => {
					bodyMat.color.set(nextModel.chassisColor);
					glassScreenMat.emissive.set(nextModel.screenAccent);
					glowBarMat.color.set(nextModel.screenAccent);
					glowBarMat.emissive.set(nextModel.screenAccent);
					ambient.intensity = nextTheme === 'dark' ? 0.95 : 1.25;
					fillLight.color.set(nextModel.screenAccent);
					// Adjust lid angle slightly for 360 convertible
					lidPivot.rotation.x = nextModel.formFactor === 'Convertible 360°' ? -0.44 : -0.24;
					if (reducedMotion) {
						renderer.render(scene, camera);
					}
				};

				const resize = () => {
					if (!stageContainer) return;
					const { clientWidth, clientHeight } = stageContainer;
					if (clientWidth === 0 || clientHeight === 0) return;
					camera.aspect = clientWidth / clientHeight;
					camera.updateProjectionMatrix();
					renderer.setSize(clientWidth, clientHeight, false);
					renderer.render(scene, camera);
				};

				const ro = new ResizeObserver(resize);
				ro.observe(stageContainer);
				resize();
				webglReady = true;

				let clockTime = 0;
				const renderLoop = () => {
					if (!isRunning || disposed) return;
					clockTime += 0.012;
					if (!isDragging) {
						laptopGroup.rotation.y += (targetRotY + Math.sin(clockTime) * 0.14 - laptopGroup.rotation.y) * 0.06;
						laptopGroup.rotation.x += (targetRotX + Math.cos(clockTime * 0.8) * 0.03 - laptopGroup.rotation.x) * 0.06;
					} else {
						laptopGroup.rotation.y += (targetRotY - laptopGroup.rotation.y) * 0.14;
						laptopGroup.rotation.x += (targetRotX - laptopGroup.rotation.x) * 0.14;
					}
					glowBarMat.emissiveIntensity = 1.45 + Math.sin(clockTime * 2.2) * 0.45;
					renderer.render(scene, camera);
					animFrameId = requestAnimationFrame(renderLoop);
				};

				const startLoop = () => {
					if (reducedMotion) {
						renderer.render(scene, camera);
						return;
					}
					if (!isRunning && !disposed) {
						isRunning = true;
						animFrameId = requestAnimationFrame(renderLoop);
					}
				};

				const stopLoop = () => {
					isRunning = false;
					if (animFrameId) {
						cancelAnimationFrame(animFrameId);
						animFrameId = 0;
					}
				};

				// Efficient background processing (modern-web-guidance: efficient-background-processing)
				const onContentVisibility = (ev: Event) => {
					const cvEvent = ev as Event & { skipped?: boolean };
					if (cvEvent.skipped) {
						stopLoop();
					} else {
						startLoop();
					}
				};

				const supportsContentVisibility = 'contentVisibility' in document.documentElement.style;
				let io: IntersectionObserver | null = null;

				if (supportsContentVisibility) {
					stageContainer.addEventListener('contentvisibilityautostatechange', onContentVisibility);
					startLoop();
				} else {
					io = new IntersectionObserver(
						(entries) => {
							for (const entry of entries) {
								if (entry.isIntersecting) startLoop();
								else stopLoop();
							}
						},
						{ rootMargin: '180px' }
					);
					io.observe(stageContainer);
				}

				const onVisibilityChange = () => {
					if (document.hidden) stopLoop();
					else startLoop();
				};
				document.addEventListener('visibilitychange', onVisibilityChange);

				cleanupThree = () => {
					stopLoop();
					ro.disconnect();
					io?.disconnect();
					stageContainer?.removeEventListener('contentvisibilityautostatechange', onContentVisibility);
					document.removeEventListener('visibilitychange', onVisibilityChange);
					baseGeo.dispose();
					kbGeo.dispose();
					tpGeo.dispose();
					glowGeo.dispose();
					lidBackGeo.dispose();
					screenGeo.dispose();
					uiPaneGeo.dispose();
					gKeyGeo.dispose();
					bodyMat.dispose();
					deckDarkMat.dispose();
					glassScreenMat.dispose();
					glowBarMat.dispose();
					tpMat.dispose();
					uiPaneMat.dispose();
					renderer.dispose();
				};
			} catch {
				webglReady = false;
			}
		}

		initThree();

		return () => {
			disposed = true;
			updateSceneColors = null;
			cleanupThree?.();
		};
	});

	function handlePointerDown(e: PointerEvent) {
		isDragging = true;
		lastPointerX = e.clientX;
		lastPointerY = e.clientY;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function handlePointerMove(e: PointerEvent) {
		if (!isDragging) return;
		const dx = e.clientX - lastPointerX;
		const dy = e.clientY - lastPointerY;
		lastPointerX = e.clientX;
		lastPointerY = e.clientY;
		targetRotY = Math.max(-1.1, Math.min(1.1, targetRotY + dx * 0.008));
		targetRotX = Math.max(-0.15, Math.min(0.65, targetRotX + dy * 0.006));
	}

	function handlePointerUp() {
		isDragging = false;
	}
</script>

<div
	bind:this={stageContainer}
	class="stage-shell"
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointercancel={handlePointerUp}
	role="img"
	aria-label={`Interactive 3D preview of ${model.name} in ${model.finishName}`}
>
	<canvas bind:this={canvasEl} class={['stage-canvas', webglReady && 'is-ready']}></canvas>

	{#if !webglReady}
		<div class="stage-fallback" aria-hidden="true">
			<div class="fallback-lid" style={`--accent-tint: ${model.screenAccent}`}></div>
			<div class="fallback-base"></div>
		</div>
	{/if}

	<div class="stage-caption">
		<span class="finish-dot" style={`background: ${model.screenAccent}`}></span>
		<span>{model.finishName}</span>
		<span class="drag-hint">Drag to inspect</span>
	</div>
</div>

<style>
	.stage-shell {
		position: relative;
		inline-size: 100%;
		aspect-ratio: 16 / 10;
		min-block-size: 240px;
		border-radius: var(--radius-lg);
		background: radial-gradient(
				65% 65% at 50% 44%,
				rgb(255 255 255 / 0.45),
				rgb(255 255 255 / 0.06) 72%
			),
			linear-gradient(155deg, rgb(66 133 244 / 0.1), rgb(8 145 178 / 0.06));
		border: 1px solid var(--glass-border);
		box-shadow: var(--glass-inner-rim);
		cursor: grab;
		touch-action: pan-y;
		overflow: clip;
		/* Defer WebGL rendering when scrolled off-screen (modern-web-guidance: efficient-background-processing) */
		content-visibility: auto;
		contain-intrinsic-size: auto none auto 340px;
	}

	.stage-shell:active {
		cursor: grabbing;
	}

	.stage-canvas {
		inline-size: 100%;
		block-size: 100%;
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.stage-canvas.is-ready {
		opacity: 1;
	}

	.stage-fallback {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		pointer-events: none;
	}

	.fallback-lid {
		inline-size: 54%;
		block-size: 46%;
		border-radius: 12px 12px 4px 4px;
		background: linear-gradient(145deg, #0d1728 0%, color-mix(in srgb, var(--accent-tint) 38%, #0d1728) 100%);
		border: 3px solid #cbd5e1;
	}

	.fallback-base {
		inline-size: 62%;
		block-size: 10px;
		margin-block-start: -18%;
		border-radius: 0 0 12px 12px;
		background: linear-gradient(90deg, #94a3b8, #e2e8f0, #94a3b8);
	}

	.stage-caption {
		position: absolute;
		inset-inline: 0.85rem;
		inset-block-end: 0.75rem;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding-block: 0.38rem;
		padding-inline: 0.72rem;
		border-radius: var(--radius-pill);
		background: var(--glass-surface-strong);
		backdrop-filter: blur(14px);
		border: 1px solid var(--glass-border);
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--ink-secondary);
		pointer-events: none;
	}

	.finish-dot {
		inline-size: 8px;
		block-size: 8px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.drag-hint {
		margin-inline-start: auto;
		color: var(--ink-muted);
		font-weight: 500;
	}
</style>

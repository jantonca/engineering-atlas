<details class="tool-notes">
<summary>What goes in the asset file?</summary>

<div class="rv-table" style="--c2:'Use it for';--c3:'Trade-off'">

| Format | Use it for | Trade-off |
|---|---|---|
| glTF 2.0 <span class="rv-label">Adoption standard · Maturity stable</span> | Deliver a scene with meshes, materials and textures. GLB can pack them into one binary file. | Separate files can be cached or loaded at different times. [Khronos glTF](https://www.khronos.org/gltf/) |
| Draco <span class="rv-label">Adoption uncertain · Maturity stable</span> | Compress mesh geometry for transfer. | Time the decode on the phone. Compare the first visible frame with an uncompressed mesh. [Draco](https://google.github.io/draco/) |
| Meshopt <span class="rv-label">Adoption uncertain · Maturity stable</span> | Encode geometry and animation buffers. Its toolchain can also build a simpler mesh. | Compression and simplification are separate choices. Inspect the outline after reducing triangles. [gltfpack](https://meshoptimizer.org/gltf/) |
| KTX2 <span class="rv-label">Adoption uncertain · Maturity stable</span> | Deliver textures. A Basis Universal payload can transcode to a compressed format the GPU supports. | Budget for transcoding, then check memory and texture detail on the target device. [Khronos KTX](https://www.khronos.org/ktx/) |
| Gaussian splatting <span class="rv-label">Adoption uncertain · glTF extension stable</span> | Recreate photographed views with many translucent ellipsoids. Each has a position, size, orientation and colour. | Dense overlapping splats can be expensive on a phone. A mesh is easier to edit or use for collisions. [Original method](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/) · [glTF extension](https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_gaussian_splatting/README.md) |

</div>
</details>

<details class="tool-notes">
<summary>Which API or engine fits the exhibit?</summary>

<div class="rv-table" style="--c2:'Use it for';--c3:'Trade-off'">

| Tool | Use it for | Trade-off |
|---|---|---|
| WebGL 2 <span class="rv-label">Adoption uncertain · Maturity stable</span> | Draw a textured mesh with a mature graphics API. | Compute work needs another approach. Check that the device can create a context. [Khronos specification](https://registry.khronos.org/webgl/specs/2.0.0/) |
| WebGPU <span class="rv-label">Adoption growing · Maturity draft</span> | Run compute and rendering on the same GPU buffers. | Device features vary. Test the actual workload and keep a fallback. [W3C specification](https://www.w3.org/TR/webgpu/) |
| Three.js <span class="rv-label">Adoption uncertain · WebGLRenderer stable · WebGPURenderer experimental</span> | Use a scene graph for cameras, lights and meshes. Its WebGPU renderer can fall back to WebGL 2. It translates compatible Three.js Shading Language (TSL) materials to WGSL or GLSL. | Test both backends. An existing custom GLSL material needs porting to use the new renderer. [Three.js renderer guide](https://threejs.org/manual/pages/webgpurenderer) |
| React Three Fiber <span class="rv-label">Adoption uncertain · Maturity stable</span> | Compose a Three.js scene in an existing React app. | A standalone exhibit can use Three.js directly. [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction) |
| Babylon.js <span class="rv-label">Adoption uncertain · Maturity stable</span> | Build an interactive exhibit with animation, picking and physics in one engine. | A gallery that only shows still images can skip the engine. [Babylon.js features](https://www.babylonjs.com/specifications/) |
| PlayCanvas <span class="rv-label">Adoption uncertain · Maturity stable</span> | Give artists a visual scene editor or use the engine directly. | An editor adds little when the entire scene comes from code. [PlayCanvas engine](https://developer.playcanvas.com/user-manual/engine/) |
| OffscreenCanvas <span class="rv-label">Adoption uncertain · Maturity stable</span> | Move compatible canvas work into a worker when it competes with page input. | Feature-test the required context in the worker. Lower the render scale if pixel work dominates. [Worker rendering](https://web.dev/articles/offscreen-canvas) |
| WebXR <span class="rv-label">Adoption uncertain · Maturity draft</span> | Place the fossil in an immersive AR or VR session. | Check the requested session mode and keep the inline exhibit available. [W3C specification](https://www.w3.org/TR/webxr/) |

</div>

WebGPU use grew between the 2024 and 2025 web crawls. Most engine and codec sources describe capabilities without measuring team adoption. [HTTP Archive usage data](https://almanac.httparchive.org/en/2025/generative-ai#webgpu)

</details>

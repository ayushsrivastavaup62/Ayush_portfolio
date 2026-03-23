import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc?v=2",
          "MyCharacter12"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;

                // Change clothing colors to match site theme
                if (mesh.material) {
                  if (mesh.name === "BODY.SHIRT") { // The shirt mesh
                    const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                    newMat.color = new THREE.Color("#8B4513");
                    mesh.material = newMat;
                  } else if (mesh.name === "Pant") {
                    const newMat = (mesh.material as THREE.Material).clone() as THREE.MeshStandardMaterial;
                    newMat.color = new THREE.Color("#000000");
                    mesh.material = newMat;
                  }
                }

                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;

            // Monitor scale is handled by GsapScroll.ts animations

            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            // Fallback: create a simple placeholder geometry
            const geometry = new THREE.BoxGeometry(2, 4, 1);
            const material = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
            const fallbackCharacter = new THREE.Mesh(geometry, material);
            fallbackCharacter.position.y = 2;
            scene.add(fallbackCharacter);
            
            const fallbackGltf = { 
              scene: fallbackCharacter,
              animations: [],
              scenes: [fallbackCharacter],
              cameras: [],
              asset: {},
              userData: {}
            } as unknown as GLTF;
            resolve(fallbackGltf);
            dracoLoader.dispose();
          }
        );
      } catch (err) {
        console.error("Character loading failed, using fallback:", err);
        // Fallback: create a simple placeholder geometry
        const geometry = new THREE.BoxGeometry(2, 4, 1);
        const material = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
        const fallbackCharacter = new THREE.Mesh(geometry, material);
        fallbackCharacter.position.y = 2;
        scene.add(fallbackCharacter);
        
        const fallbackGltf = { 
          scene: fallbackCharacter,
          animations: [],
          scenes: [fallbackCharacter],
          cameras: [],
          asset: {},
          userData: {}
        } as unknown as GLTF;
        resolve(fallbackGltf);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;

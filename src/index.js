import * as deepar from "deepar";
import Carousel from "./carousel.js";

(async function () {
  const previewElement = document.getElementById("ar-screen");

  const effectList = [
    "effects/ray-ban-wayfarer.deepar",
    "effects/viking_helmet.deepar",
    // "effects/MakeupLook.deepar",
    // "effects/Split_View_Look.deepar",
    // "effects/flower_face.deepar",
    // "effects/Stallone.deepar",
    "effects/galaxy_background_web.deepar",
    // "effects/Humanoid.deepar",
    // "effects/Neon_Devil_Horns.deepar",
    // "effects/Ping_Pong.deepar",
    // "effects/Pixel_Hearts.deepar",
    // "effects/Snail.deepar",
    // "effects/Hope.deepar",
    "effects/Vendetta_Mask.deepar",
    // "effects/Fire_Effect.deepar",
  ];

  let deepAR = null;

  // Initialize DeepAR with an effect file.
  try {
    deepAR = await deepar.initialize({
      licenseKey: "df383278e18d7e5f6018a92eee7404425851676ed82e70f0177c66fb283f61d17cae769d5342ce09",
      previewElement,
      // canvas: document.getElementById("canvas"),
      effect: effectList[0],
      // rootPath: "/deepar-resources/",
      additionalOptions: {
        cameraConfig: {
          // facingMode: 'environment'  // uncomment this line to use the rear camera
        },
      },
    });
  } catch (error) {
    console.error(error);
    // document.getElementById("loading-screen").style.display = "none";
    // document.getElementById("permission-denied-screen").style.display = "block";
    return;
  }

  // Hide the loading screen.
  // document.getElementById("loading-screen").style.display = "none";
  document.getElementById("ar-screen").style.display = "block";

  window.effect = effectList[0];

  const glassesCarousel = new Carousel("carousel");
  glassesCarousel.onChange = async (value) => {
    const loadingSpinner = document.getElementById("loading-spinner");

    if (window.effect !== effectList[value]) {
      // loadingSpinner.style.display = "block";
      await deepAR.switchEffect(effectList[value]);
      window.effect = effectList[value];
    }
    loadingSpinner.style.display = "none";
  };
})();

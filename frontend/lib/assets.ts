// Central asset registry — static imports so Next.js fingerprints and
// optimizes every image. All artwork comes from `frontend/images/`
// (supplied WebP photos exported from the Figma design).

// Background photos (Figma image fills, matched by imageRef)
import heroBg from "@/images/Agricultural_drone_scanning_farm…_c1d8d0be_2K 1.webp";
import classesBg from "@/images/Farm_banner_illustration_cf9f5a3e_2K 1.webp";
import soilBg from "@/images/Underground_soil_bed_vector_illu…_c9c796c9_2K 1.webp";
import twilightBg from "@/images/Wind_turbines_on_agricultural_la…_25ac0cb1_2K 1.webp";
import quickScanBg from "@/images/Farm_banner_illustration_design_7897d729_2K 1.webp";
import footerBg from "@/images/Underground_soil_bed_vector_illu…_544f39bf_2K 1.webp";

/** The farm banner also illustrates the app (predict aside, dashboard banner). */
const farmIllustration = classesBg;

export {
  heroBg,
  classesBg,
  soilBg,
  twilightBg,
  quickScanBg,
  footerBg,
  farmIllustration,
};

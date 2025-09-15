
export function getLogoSrc(logo) {
  if (!logo) return "/fallback-logo.png"; // default fallback

  // If it's already a full URL (http or base64)
  if (typeof logo === "string" && (logo.startsWith("http") || logo.startsWith("data:"))) {
    return logo;
  }

  try {
    // Try loading from local assets folder
    return require(`../../Assets/images/${logo}`);
  } catch (err) {
    // If not found, fallback
    return "/fallback-logo.png";
  }
}

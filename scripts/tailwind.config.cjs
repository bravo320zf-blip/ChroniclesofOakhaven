// From the project root run
// npx --yes tailwindcss@3.4.17 -c scripts/tailwind.config.cjs -i scripts/tailwind.input.css -o css/game-utilities.css --minify
// Bump the HTML stylesheet version whenever generated styles change.
module.exports = {
  content: ["./chronicles_of_oakhaven_the_gamebook_rpg.html", "./js/**/*.js", "./data/**/*.js"]
};

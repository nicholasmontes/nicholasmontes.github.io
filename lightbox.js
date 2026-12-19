// Opens project images in a <dialog> on the same page.
// Without this script the thumbnails are plain links to the image files.
const dialog = document.createElement("dialog");
dialog.className = "lightbox";
dialog.innerHTML = '<button type="button">Close</button><img alt="">';
document.body.append(dialog);

const full = dialog.querySelector("img");
let opener = null;

document.querySelectorAll("a.thumb").forEach((thumb) => {
  thumb.setAttribute("aria-haspopup", "dialog");
  thumb.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const alt = thumb.querySelector("img").alt;
    opener = thumb;
    full.src = thumb.href;
    full.alt = alt;
    dialog.setAttribute("aria-label", alt);
    dialog.showModal();
  });
});

// the dialog fills the screen, so a click on anything but the image is a click outside it
dialog.addEventListener("click", (event) => {
  if (event.target !== full) dialog.close();
});

dialog.addEventListener("close", () => {
  full.removeAttribute("src");
  opener.focus();
});

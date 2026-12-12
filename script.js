/* 프로젝트 썸네일: 이미지가 실제로 로드된 경우에만 자리를 보여줌 */
document.querySelectorAll(".p-thumb img").forEach((img) => {
  const ok = () => img.parentElement.classList.add("loaded");
  const fail = () => img.parentElement.remove();
  if (img.complete) (img.naturalWidth ? ok : fail)();
  else {
    img.addEventListener("load", ok);
    img.addEventListener("error", fail);
  }
});

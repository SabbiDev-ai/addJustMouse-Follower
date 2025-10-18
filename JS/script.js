// ata just cursor namer akti js file a copy past marlei hobe//
// mouse follower start////////////////////
// 🎯 Smooth Mouse Follower (fully isolated)
(function () {
  const follower = document.getElementById("mouse-follower");
  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;
  const speed = 0.1; // যত কম হবে, তত ধীরে follow করবে

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;

    // এখানে হালকা offset দিচ্ছি যেন মাউসের ঠিক মাঝখানে থাকে
    follower.style.left = currentX + "px";
    follower.style.top = currentY + "px";

    requestAnimationFrame(animate);
  }

  animate();
})();

// mouse follower end/////////////////


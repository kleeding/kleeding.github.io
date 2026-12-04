// Return hovered/focused items back to normal on mobile devices
export default function setTouchend() {
  document.addEventListener("DOMContentLoaded", function () {
    function isTouchDevice() {
      return (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0
      );
    }

    if (isTouchDevice()) {
      document.addEventListener("touchend", function (e) {
        let mouseUpEvent = new MouseEvent("mouseup", {
          bubbles: true,
          cancelable: true,
          view: window,
        });

        e.target.dispatchEvent(mouseUpEvent);

        if (
          document.activeElement &&
          document.activeElement !== document.body
        ) {
          document.activeElement.blur();
        }
      });
    }
  });
}

const form = document.getElementById("qrForm");
const input = document.getElementById("qrInput");
const qrContainer = document.getElementById("qrcode");
const message = document.getElementById("message");
const downloadBtn = document.getElementById("downloadBtn");

let currentValue = "";

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = input.value.trim();
  message.textContent = "";
  qrContainer.replaceChildren();
  downloadBtn.disabled = true;
  currentValue = "";

  if (!value) {
    message.textContent = "Please enter text or a URL.";
    input.focus();
    return;
  }

  if (typeof QRCode === "undefined") {
    message.textContent = "The QR library could not load. Check your internet connection and refresh.";
    return;
  }

  try {
    new QRCode(qrContainer, {
      text: value,
      width: 200,
      height: 200,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });

    currentValue = value;
    downloadBtn.disabled = false;
    message.style.color = "#047857";
    message.textContent = "QR code generated successfully.";
  } catch (error) {
    message.style.color = "#b91c1c";
    message.textContent = "Could not generate the QR code. Try shorter text.";
  }
});

downloadBtn.addEventListener("click", function () {
  const canvas = qrContainer.querySelector("canvas");
  const image = qrContainer.querySelector("img");
  let dataUrl = "";

  if (canvas) {
    dataUrl = canvas.toDataURL("image/png");
  } else if (image && image.src) {
    dataUrl = image.src;
  }

  if (!dataUrl || !currentValue) {
    message.style.color = "#b91c1c";
    message.textContent = "Generate a QR code before downloading.";
    return;
  }

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "qr-code.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
});

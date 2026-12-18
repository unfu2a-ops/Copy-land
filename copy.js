(() => {
  "use strict";

  const phoneLink = document.querySelector(".contact-link.phone");
  const phoneText = document.querySelector(".desktop-phone");

  if (!phoneLink || !phoneText) return;

  // تشخیص دسکتاپ
  const desktopQuery = window.matchMedia(
    "(min-width: 900px) and (hover: hover) and (pointer: fine)",
  );

  let toastTimer;

  // نمایش پیام کپی
  function showToast(message) {
    let toast = document.querySelector(".copy-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.className = "copy-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");

      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  // کپی شماره تلفن
  async function copyPhoneNumber(number) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(number);
      return;
    }

    // روش جایگزین برای مرورگرهای قدیمی
    const helper = document.createElement("textarea");

    helper.value = number;
    helper.setAttribute("readonly", "");

    helper.style.position = "fixed";
    helper.style.opacity = "0";
    helper.style.pointerEvents = "none";

    document.body.appendChild(helper);

    helper.select();
    helper.setSelectionRange(0, helper.value.length);

    const copied = document.execCommand("copy");

    helper.remove();

    if (!copied) {
      throw new Error("Clipboard copy failed");
    }
  }

  // کلیک روی شماره تلفن
  phoneLink.addEventListener("click", async (event) => {
    // موبایل: لینک tel دست نخورده باقی می‌ماند
    if (!desktopQuery.matches) return;

    // فقط کلیک روی خود شماره باعث کپی می‌شود
    if (!event.target.closest(".desktop-phone")) return;

    event.preventDefault();

    const number = phoneText.textContent.replace(/\s+/g, "").trim();

    if (!number) return;

    try {
      await copyPhoneNumber(number);

      showToast("شماره تلفن کپی شد");
    } catch (error) {
      showToast("کپی شماره انجام نشد؛ دوباره تلاش کنید");
    }
  });

  // تشخیص تغییر اندازه صفحه
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", () => {
      const desktop = desktopQuery.matches;

      phoneLink.setAttribute(
        "aria-label",
        desktop ? "برای کپی شماره تلفن کلیک کنید" : "برای تماس تلفنی لمس کنید",
      );
    });
  }
})();

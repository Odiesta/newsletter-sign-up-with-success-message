class Modal extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  show() {
    const modalDiv = this.querySelector(".modal");
    const overlay = this.querySelector(".modal-overlay");
    modalDiv.style.display = "flex";
    overlay.style.display = "block";
  }

  hide() {
    const modalDiv = this.querySelector(".modal");
    const overlay = this.querySelector(".modal-overlay");
    modalDiv.style.display = "none";
    overlay.style.display = "none";
  }

  static get observedAttributes() {
    return ["email"];
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const email = this.getAttribute("email") || "your@email.com";
    this.innerHTML = `
    <div class="modal" style="display: none">
      <div class="modal__wrapper">
        <div class="modal__icon-wrapper">
          <img
            src="assets/images/icon-success.svg"
            alt=""
            class="modal__icon"
          />
        </div>
        <h1 class="modal__title">Thanks for subscribing!</h1>
        <p class="modal__description">
          A confirmation email has been sent to
          <span class="modal__email">${email}</span>. Please open it and click
          the button inside to confirm your subscription. Dismiss message
        </p>
      </div>
      <button-custom text="Dismiss message"></button-custom>
    </div>
    <div class="modal-overlay"></div>
    `;

    const dismissBtn = this.querySelector("button-custom");
    dismissBtn.addEventListener("click", () => this.hide());
  }
}

customElements.define("custom-modal", Modal);

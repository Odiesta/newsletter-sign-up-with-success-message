class ButtonSubscribe extends HTMLElement {
  connectedCallback() {
    const text = this.getAttribute("text") || "Subscribe";
    this.innerHTML = `
    <button class="button">${text}</button>
    `;
  }
}

customElements.define("button-custom", ButtonSubscribe);

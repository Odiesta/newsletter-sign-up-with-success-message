class TextInput extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <div class="input__container">
      <label class="input__email-label" for="user-email">Email Address</label>
      <input
        type="email"
        id="user-email"
        name="email"
        placeholder="email@company.com"
        autocomplete="email"
        class="input__email"
      />
    </div>
    `;
  }
}

customElements.define("text-input", TextInput);

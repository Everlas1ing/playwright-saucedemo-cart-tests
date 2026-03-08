import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { Header } from "./components/Header";

export class CartPage extends BasePage {

    override readonly url = "/cart.html";

    readonly header: Header;

    readonly container: Locator;
    readonly cartItems: Locator;

    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        super(page);

        this.header = new Header(page);

        this.container = page.locator(".cart_list");
        this.cartItems = page.locator(".cart_item");

        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    itemByName(name: string): Locator {
        return this.cartItems.filter({
            has: this.page.locator(".inventory_item_name", { hasText: name })
        }).first();
    }

    async expectOpened(): Promise<void> {
        await expect(this.page).toHaveURL(/cart.html/);
        await expect(this.container).toBeVisible();
        await this.header.expectVisible();
    }

    async expectItemVisible(name: string): Promise<void> {
        await expect(this.itemByName(name)).toBeVisible();
    }

    async removeItem(name: string): Promise<void> {
        const item = this.itemByName(name);
        await item.getByRole("button", { name: "Remove" }).click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }
}
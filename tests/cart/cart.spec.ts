import { test, expect } from "../../src/fixtures/baseTest";
import { InventoryPage } from "../../src/pages/InventoryPage";
import { CartPage } from "../../src/pages/CartPage";

test.describe("@cart Cart functionality tests", () => {

    test.beforeEach(async ({ page }) => {
        const inventory = new InventoryPage(page);

        await inventory.open();
        await inventory.expectOpened();
    });

    test("Add one item → badge = 1 → item in cart", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addItem("Sauce Labs Backpack");

        await inventory.expectCartBadge(1);

        await inventory.openCart();

        await cart.expectOpened();
        await cart.expectItemVisible("Sauce Labs Backpack");
    });

    test("Add two items → badge = 2 → both in cart", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addItem("Sauce Labs Backpack");
        await inventory.addItem("Sauce Labs Bike Light");

        await inventory.expectCartBadge(2);

        await inventory.openCart();

        await cart.expectItemVisible("Sauce Labs Backpack");
        await cart.expectItemVisible("Sauce Labs Bike Light");
    });

    test("Remove item from Inventory → badge updates", async ({ page }) => {
        const inventory = new InventoryPage(page);

        await inventory.addItem("Sauce Labs Backpack");
        await inventory.addItem("Sauce Labs Bike Light");

        await inventory.removeItem("Sauce Labs Backpack");

        await inventory.expectCartBadge(1);

        await inventory.openCart();
    });

    test("Remove item from Cart → badge updates", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addItem("Sauce Labs Backpack");
        await inventory.addItem("Sauce Labs Bike Light");

        await inventory.openCart();

        await cart.removeItem("Sauce Labs Backpack");

        await inventory.header.expectCartBadgeCount(1);
    });

    test("Continue Shopping returns to Inventory", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);

        await inventory.addItem("Sauce Labs Backpack");

        await inventory.openCart();

        await cart.continueShopping();

        await inventory.expectOpened();

        await inventory.expectCartBadge(1);
    });

    test("Button changes from Add to Remove after adding item", async ({ page }) => {

        const inventory = new InventoryPage(page);

        const item = inventory.itemByName("Sauce Labs Backpack");

        await item.getByRole("button", { name: "Add to cart" }).click();

        await expect(item.getByRole("button", { name: "Remove" })).toBeVisible();

    });

    test("Cart badge disappears after removing last item", async ({ page }) => {

        const inventory = new InventoryPage(page);

        await inventory.addItem("Sauce Labs Backpack");

        await inventory.expectCartBadge(1);

        await inventory.removeItem("Sauce Labs Backpack");

        await expect(inventory.cartBadge).toBeHidden();

    });

});
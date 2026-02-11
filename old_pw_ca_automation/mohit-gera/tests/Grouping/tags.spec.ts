import { test } from '@playwright/test';

test.describe('E-commerce', () => {

    test('Customer login @smoke @auth', async () => {
        console.log('Customer logged in successfully');
        throw new Error('beforeAll failed → environment not ready');
    });

    test('Browse products @catalog', async () => {
        console.log('Product list loaded');
    });

    test('Add product to cart @smoke @cart', async () => {
        console.log('Product added to cart');
    });

    test('Add product to cart @smoke', async () => {
        console.log('Product added to cart');
    });

    test('Apply coupon code @cart @regression', async () => {
        console.log('Coupon applied successfully');
    });

    test('Checkout with credit card @payment @staging-only @slow', async () => {
        console.log('Payment completed');
    });

});
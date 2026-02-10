import { test, expect } from '@playwright/test';

test.describe('demo', () => {

    // Runs once before all tests
    test.beforeAll(() => {
        console.log('beforeAll1 → Environment and test data initialized');
        // throw new Error('beforeAll failed → environment not ready');
    });
      test.beforeAll(() => {
        console.log('beforeAll2 → Environment and test data initialized');
        // throw new Error('beforeAll failed → environment not ready');
    });

    // Runs before EACH test
    test.beforeEach(() => {
        console.log('beforeEach1 → User logged in with fresh session');
        // throw new Error('beforeEach failed → login service down');
    });

     test.beforeEach(() => {
        console.log('beforeEach2 → User logged in with fresh session');
        // throw new Error('beforeEach failed → login service down');
    });

    // TEST 1
    test('Checkout page must load (HARD assertion)', () => {
        console.log('TEST 1 → Navigating to checkout page');
        console.log('HARD ASSERTION → Checkout page loaded');

        // expect(false).toBe(true);

        // console.log('TEST 1 → Checkout page validation PASSED');
    });

    // TEST 2 
    test('Checkout UI elements validation (SOFT assertions)', () => {
        console.log('TEST 2 → Validating checkout UI elements');

        console.log('SOFT ASSERTION → Promo banner visible');
        // expect.soft(false).toBe(true); 

        console.log('SOFT ASSERTION → Order summary visible');
        // expect.soft(true).toBe(true);

        console.log('SOFT ASSERTION → Footer visible');
        expect(false).toBe(true); 

        console.log('TEST 2 → UI validation PASSED');
    });

    // TEST 3 
    test('Order payment processing', () => {
        console.log('TEST 3 → Processing payment');

        // throw new Error('Payment gateway timeout');

        console.log('TEST 3 → Payment completed successfully');
    });

    // Runs after EACH test
    test.afterEach(() => {
        console.log('afterEach → User logged out and session cleared');
        // throw new Error('afterEach failed → logout API error');
    });

    // Runs once after all tests
    test.afterAll(() => {
        console.log('afterAll → Test data cleaned and connections closed');
        // throw new Error('afterAll failed → cleanup incomplete');
    });

});

test.describe('demo2', () => {

    // Runs once before all tests
    test.beforeAll(() => {
        console.log('beforeAll1 → Environment and test data initialized');
        // throw new Error('beforeAll failed → environment not ready');
    });
      test.beforeAll(() => {
        console.log('beforeAll2 → Environment and test data initialized');
        // throw new Error('beforeAll failed → environment not ready');
    });

    // Runs before EACH test
    test.beforeEach(() => {
        console.log('beforeEach1 → User logged in with fresh session');
        // throw new Error('beforeEach failed → login service down');
    });

     test.beforeEach(() => {
        console.log('beforeEach2 → User logged in with fresh session');
        // throw new Error('beforeEach failed → login service down');
    });

    // TEST 1
    test('Checkout page must load (HARD assertion)', () => {
        console.log('TEST 1 → Navigating to checkout page');
        console.log('HARD ASSERTION → Checkout page loaded');

        // expect(false).toBe(true);

        // console.log('TEST 1 → Checkout page validation PASSED');
    });

    // TEST 2 
    test('Checkout UI elements validation (SOFT assertions)', () => {
        console.log('TEST 2 → Validating checkout UI elements');

        console.log('SOFT ASSERTION → Promo banner visible');
        // expect.soft(false).toBe(true); 

        console.log('SOFT ASSERTION → Order summary visible');
        // expect.soft(true).toBe(true);

        console.log('SOFT ASSERTION → Footer visible');
        // expect.soft(false).toBe(true); 

        console.log('TEST 2 → UI validation PASSED');
    });

    // TEST 3 
    test('Order payment processing', () => {
        console.log('TEST 3 → Processing payment');

        // throw new Error('Payment gateway timeout');

        console.log('TEST 3 → Payment completed successfully');
    });

    // Runs after EACH test
    test.afterEach(() => {
        console.log('afterEach → User logged out and session cleared');
        // throw new Error('afterEach failed → logout API error');
    });

    // Runs once after all tests
    test.afterAll(() => {
        console.log('afterAll → Test data cleaned and connections closed');
        // throw new Error('afterAll failed → cleanup incomplete');
    });

});

import { test, expect } from '@playwright/test';

test.beforeAll('Before All', async () => {
    console.log('beforeAll: runs ONCE before all tests');
});

test.beforeEach('Before Each', async () => {
    console.log('beforeEach: runs BEFORE every test');
});

test.afterEach('After Each', async () => {
    console.log('afterEach: runs AFTER every test');
});

test.afterAll('After All', async () => {
    console.log('afterAll: runs ONCE after all tests');
});

test('Test 1', async () => {
    console.log('Test 1 execution');
});

test('Test 2', async () => {
    console.log('Test 2 execution');
});

test('Test 3', async () => {
    console.log('Test 3 execution');
});

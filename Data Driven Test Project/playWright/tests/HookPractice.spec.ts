import {test} from '@playwright/test';
test.beforeAll(async()=>{
    console.log("launch the browser");//it will execute only one time at begining of 
})

test.beforeEach(async()=>{
    console.log ("login Application");//it will execute before each and every test case
})

test. afterEach(async()=>{
    console.log ("logout Application");//it will execute after each and every test case
})

test .afterAll(async()=>{
    console.log ("close the browser");//it will execute only one time at end of all test cases
 })

test('Create lead',async()=>{
    console.log('Create lead with valid data');
})
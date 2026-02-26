import {test,expect} from "@playwright/test";
import {InterestCalculatorPage} from "../pages/InteresetCalculatorPage";
import {LoginPage} from "../pages/LoginPage";
import { computeInterest } from "../utils/interest";
import { testScenarios } from "../utils/testData";


test.describe("Interest Calculator",()=>{
    testScenarios.forEach(({principal,rate,duration,expected})=>{
        test(`should calculate interest for principal: ${principal}, rate: ${rate}%, duration: ${duration}`,async({page})=>{
            const loginPage = new LoginPage(page);
            await loginPage.login();
            const interestCalculator = new InterestCalculatorPage(page);
            await page.goto("/");   
            await interestCalculator.calculateInterest(principal,rate,duration);
            const resultText = await page.locator("#result").textContent();
            const result = parseFloat(resultText?.replace("Calculated Interest: $","") || "0");
            const expectedInterest = computeInterest(principal,parseFloat(rate),duration);
            expect(result).toBe(expectedInterest);
        })
    })
})
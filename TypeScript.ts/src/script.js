"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var playwright_1 = require("playwright");
function Vtiger() {
    return __awaiter(this, void 0, void 0, function () {
        var browser, context, page, userName, password, loginBottun, feedBack, pageArry, feedbackPage, i, pegeObj, url;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, playwright_1.chromium.launch({ headless: false })];
                case 1:
                    browser = _a.sent();
                    return [4 /*yield*/, browser.newContext()];
                case 2:
                    context = _a.sent();
                    return [4 /*yield*/, context.newPage()];
                case 3:
                    page = _a.sent();
                    return [4 /*yield*/, page.goto("http://localhost:8888/")];
                case 4:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//input[@name='user_name']")];
                case 5:
                    userName = _a.sent();
                    return [4 /*yield*/, userName.fill("admin")];
                case 6:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//input[@name='user_password']")];
                case 7:
                    password = _a.sent();
                    return [4 /*yield*/, password.fill("Abcd@123")];
                case 8:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//input[@id='submitButton']")];
                case 9:
                    loginBottun = _a.sent();
                    return [4 /*yield*/, loginBottun.click()];
                case 10:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//img[@src='themes/softed/images/info.PNG']").hover()];
                case 11:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//a[text()='Help']").click()];
                case 12:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//img[@src='themes/softed/images/info.PNG']").hover()];
                case 13:
                    _a.sent();
                    return [4 /*yield*/, page.locator("//a[text()='Feedback']")];
                case 14:
                    feedBack = _a.sent();
                    return [4 /*yield*/, feedBack.click()];
                case 15:
                    _a.sent();
                    return [4 /*yield*/, page.screenshot({ path: "test/help.png" })];
                case 16:
                    _a.sent();
                    return [4 /*yield*/, page.waitForTimeout(60000)];
                case 17:
                    _a.sent();
                    return [4 /*yield*/, context.pages()];
                case 18:
                    pageArry = _a.sent();
                    feedbackPage = null;
                    i = 0;
                    _a.label = 19;
                case 19:
                    if (!(i < pageArry.length)) return [3 /*break*/, 22];
                    pegeObj = pageArry[i];
                    return [4 /*yield*/, pegeObj.url()];
                case 20:
                    url = _a.sent();
                    if (url === "https://www.vtiger.com/products/crm/feedback.php?uid=cd5845ce390053a772d647b78dd09c73&version=5.4.0&email=abcd@gmail.com") {
                        console.log("found");
                        feedbackPage = pegeObj;
                        return [3 /*break*/, 22];
                    }
                    _a.label = 21;
                case 21:
                    i++;
                    return [3 /*break*/, 19];
                case 22:
                    if (!feedbackPage) return [3 /*break*/, 24];
                    return [4 /*yield*/, feedbackPage.locator("//textarea[@name='description']").fill("hello")];
                case 23:
                    _a.sent();
                    _a.label = 24;
                case 24: return [2 /*return*/];
            }
        });
    });
}
Vtiger();

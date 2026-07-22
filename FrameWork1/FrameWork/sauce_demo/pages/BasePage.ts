import { test, expect, Locator, Page } from '@playwright/test'

export class BasePage {

    page: Page;
    constructor(page: Page) {
        this.page = page;

    }
    ///  our  generic method 
    ///  util method
    //  wrapper method

    //<====================== CLICK ACTIONS  ======================

    /*   this method is to normal click on elements 
         param - Locator
         return -  void
    */
    async click(locator: Locator): Promise<void> {
        await locator.click();
    }
    /* 
    Double click on an element.
    @param locator - Target element locator.
    @returns Promise
    */

    async doubleClick(locator: Locator): Promise<void> {
       return await locator.dblclick();
    }

    /*
    
    Right click on an element.
    @param locator - Target element locator.
    @returns Promise
    
    */

    async rightClick(locator: Locator): Promise<void> {
      return  await locator.click({ button: 'right' }

        );
    }

    /*
    
    Force click on an element is not actionable.
    @param locator - Target element locator.
    @returns Promise
    */

    async forceClick(locator: Locator): Promise<void> {
      return  await locator.click({ force: true });
    }

    /*
    
    Click an element by index from a collection.
    @param locator - Collection locator.
    @param index - Element index.
    @returns Promise
    */

    async clickByIndex(locator: Locator, index: number): Promise<void> {
       return await locator.nth(index).click();
    }


    //<==================== TEXTBOX ACTIONS ============================>

    /*
   Fill text into an input field.
   @param locator - Input field locator.
   @param value - Text to enter.
   @returns Promise
   */

    async fill(locator: Locator, value: string): Promise<void> {
       return await locator.fill(value);
    }

    /*
    Type text sequentially into an input field.
    @param locator - Input field locator.
    @param value - Text to type.
    @returns Promise
    */

    async pressSequentially(locator: Locator, value: string): Promise<void> {
       return await locator.pressSequentially(value);
    }
    /*
   Clear text from an input field.
   @param locator - Input field locator.
   @returns Promise
   */


    async clear(locator: Locator): Promise<void> {
       return await locator.clear();
    }

    /*
    Append text into an existing input field.
    @param locator - Input field locator.
    @param value - Text to append.
    @returns Promise
    */

    async appendText(locator: Locator, value: string): Promise<void> {
        return await locator.pressSequentially(value);
    }


    //<===================== KEYBOARD ACTIONS ==========================
    /*
    
    Press a keyboard key on an element.
    @param locator - Target element locator.
    @param key - Keyboard key.
    @returns Promise
    */

    async press(locator: Locator, key: string): Promise<void> {
        return await locator.press(key);
    }

    /*
   Press Enter key on an element.
   @param locator - Target element locator.
   @returns Promise
   */

    async pressEnter(locator: Locator): Promise<void> {
       return await locator.press('Enter');
    }

    /*
   Press Tab key on an element.
   @param locator - Target element locator.
   @returns Promise
   */

    async pressTab(locator: Locator): Promise<void> {
       return await locator.press('Tab');
    }


    //<====================== ELEMENT INFO =============================>
    /*
   Get text content of an element.
   @param locator - Target element locator.
   @returns Element text.
   */

    async getText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }
    /*
    
    Get text from all matching elements.
    @param locator - Collection locator.
    @returns Array of texts.
    */


    async getAllTexts(locator: Locator): Promise<string[]> {
        return await locator.allInnerTexts();
    }

    /*
    
    Get attribute value from an element.
    @param locator - Target element locator.
    @param attribute - Attribute name.
    @returns Attribute value.
    */


    async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
        return await locator.getAttribute(attribute);
    }
    /*
   Get value from an input field.
   @param locator - Input field locator.
   @returns Input value.
   */

    async getInputValue(locator: Locator): Promise<string> {
        return await locator.inputValue();
    }

    /*
    
    Get total count of matching elements.
    @param locator - Collection locator.
    @returns Number of elements.
    */

    async getElementCount(locator: Locator): Promise<number> {
        return await locator.count();
    }


    //<======================== DROPDOWN  =========================>


    async selectByLabel(locator: Locator, label: string): Promise<void> {
        await locator.selectOption({ label });
    }

    async selectByValue(locator: Locator, value: string): Promise<void> {
        await locator.selectOption({ value });
    }

    async selectByIndex(locator: Locator, index: number): Promise<void> {
        await locator.selectOption({ index });
    }

    async getSelectedOptions(locator: Locator): Promise<string[]> {
        return await locator.evaluate(
            (dropdown: HTMLSelectElement) =>
                Array.from(dropdown.selectedOptions).map(option => option.text)
        );
    }

    async getDropdownOptions(locator: Locator): Promise<string[]> {
        return await locator.evaluate(
            (dropdown: HTMLSelectElement) =>
                Array.from(dropdown.options).map(option => option.text)
        );
    }


    //<========================  CHECKBOX & RADIO  ==========================>

    async check(locator: Locator): Promise<void> {
        await locator.check();
    }

    async uncheck(locator: Locator): Promise<void> {
        await locator.uncheck();
    }

    async selectRadio(locator: Locator): Promise<void> {
        await locator.check();
    }


    //<====================  MOUSE ACTIONS  ==========================>

    async hover(locator: Locator): Promise<void> {
        await locator.hover();
    }

    async dragAndDrop(source: string, target: string): Promise<void> {
        await this.page.locator(source).dragTo(
            this.page.locator(target)
        );
    }

    //<=================  MULTIPLE ELEMENTS  ========================


    async clickAll(locator: Locator): Promise<void> {
        const elements = locator;

        const count = await elements.count();

        for (let i = 0; i < count; i++) {
            await elements.nth(i).click();
        }
    }

    async getTextByIndex(locator: Locator, index: number): Promise<string> {
        return await locator.nth(index).innerText();
    }

    async getAttributeByIndex(
        locator: Locator,
        index: number,
        attribute: string
    ): Promise<string | null> {
        return await locator
            .nth(index)
            .getAttribute(attribute);
    }


    //<====================  WINDOWS / TABS ========================


    async getAllPages() {
        return this.page.context().pages();
    }

    async getPageCount(): Promise<number> {
        return this.page.context().pages().length;
    }

    async switchToTab(index: number) {
        const pages = this.page.context().pages();
        return pages[index];
    }

    async getLatestTab() {
        const pages = this.page.context().pages();
        return pages[pages.length - 1];
    }

    async closeCurrentTab(): Promise<void> {
        await this.page.close();
    }

    //<================== ALERTS =========================>

    async acceptAlert(): Promise<void> {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
    }

    async dismissAlert(): Promise<void> {
        this.page.once('dialog', async dialog => {
            await dialog.dismiss();
        });
    }

    async acceptPrompt(text: string): Promise<void> {
        this.page.once('dialog', async dialog => {
            await dialog.accept(text);
        });
    }

    //<================= SCROLLING ========================>


    async scrollToElement(locator: Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }

    async scrollToTop(): Promise<void> {
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

    async scrollToBottom(): Promise<void> {
        await this.page.evaluate(() =>
            window.scrollTo(0, document.body.scrollHeight)
        );
    }

    async scrollBy(x: number, y: number): Promise<void> {
        await this.page.evaluate(
            ({ x, y }) => window.scrollBy(x, y),
            { x, y }
        );
    }
   
    async scrollToBottomEnd() {
    await this.page.locator("body").click();
    await this.page.keyboard.press("End");
}

    //<============== JAVASCRIPT METHODS ===================>


    async jsClick(locator: Locator): Promise<void> {
        await locator.evaluate((e: HTMLElement) => e.click());
    }

    async jsType(locator: Locator, value: string): Promise<void> {
        await locator.evaluate((e: HTMLInputElement, val) => e.value = val, value);
    }

    //<=========== BROWSER METHODS==========>//

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async refresh(): Promise<void> {
        await this.page.reload();
    }

    async goBack(): Promise<void> {
        await this.page.goBack();
    }

    async goForward(): Promise<void> {
        await this.page.goForward();
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    getCurrentUrl(): string {
        return this.page.url();
    }

//=======================<SCREENSHORT>=======================
  // Screenshot
  async takeElementScreenshot(element: Locator, path: string) {
    await element.screenshot({ path: path });
  }

  // Take Page Screenshot
  async takePageScreenshot(page: Page, path: string) {
    await page.screenshot({ path: path, fullPage: true });
  }


  
}






















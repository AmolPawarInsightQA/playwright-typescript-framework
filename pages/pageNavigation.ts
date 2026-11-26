import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { log } from '../helpers/logger';

export class PageNavigation extends BasePage {
  readonly youtubeButton: Locator;
  readonly twitterButton: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly signInButton: Locator;
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.youtubeButton = page.locator('a[href="https://youtube.com/MukeshOtwani"]').first();
    this.twitterButton = page.locator('a[href="https://twitter.com/MukeshOtwani"]').first();
    this.email = page.getByPlaceholder('Enter Email');
    this.password = page.getByPlaceholder('Enter Password');
    this.signInButton = page.getByRole('button', { name: /sign in/i });
    this.welcomeMessage = page.getByText('Welcome Admin Manager to Learn Automation Courses', { exact: true });
  }

  async openLoginPage(url: string): Promise<void> {
    await log('info', 'Open the course application login page');
    await this.navigate(url);
  }

  async openSocialPage(button: Locator): Promise<Page> {
    await log('info', 'Open a social media page in a new tab');
    const newPagePromise = this.page.context().waitForEvent('page');
    await this.click(button);
    const newPage = await newPagePromise;
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }

  async login(email: string, password: string): Promise<void> {
    await log('info', 'Sign in to the course application');
    await this.fill(this.email, email);
    await this.fill(this.password, password);
    await this.click(this.signInButton);
  }
}
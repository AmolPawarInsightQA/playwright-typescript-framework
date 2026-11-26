import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { log } from '../helpers/logger';

export class CourseEnrollmentPage extends BasePage {
  readonly playwrightCourseCard: Locator;
  readonly addToCartButton: Locator;
  readonly cartButton: Locator;
  readonly enrollNowButton: Locator;
  readonly enrollmentDialog: Locator;
  readonly addressInput: Locator;
  readonly phoneInput: Locator;
  readonly enrollmentSubmitButton: Locator;
  readonly cancelEnrollmentButton: Locator;
  readonly orderConfirmation: Locator;

  constructor(page: Page) {
    super(page);
    this.playwrightCourseCard = page.locator('.course-card').filter({
      has: page.getByRole('heading', { name: 'Playwright Automation', exact: true })
    });
    this.addToCartButton = this.playwrightCourseCard.getByRole('button', { name: /add to cart/i });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.enrollNowButton = page.getByRole('button', { name: 'Enroll Now', exact: true });
    this.enrollmentDialog = page.getByRole('dialog');
    this.addressInput = this.enrollmentDialog.locator('#address');
    this.phoneInput = this.enrollmentDialog.locator('#phone');
    this.enrollmentSubmitButton = this.enrollmentDialog.getByRole('button', { name: 'Enroll Now', exact: true });
    this.cancelEnrollmentButton = this.enrollmentDialog.getByRole('button', { name: /cancel/i });
    this.orderConfirmation = this.enrollmentDialog.getByRole('heading', { name: /^Your order id is order-.+$/ });
  }

  async addPlaywrightCourseToCart(): Promise<void> {
    await log('info', 'Add the Playwright Automation course to the cart');
    await this.click(this.addToCartButton);
  }

  async openCart(): Promise<void> {
    await log('info', 'Open the shopping cart');
    await this.click(this.cartButton);
  }

  async openEnrollmentDialog(): Promise<void> {
    await log('info', 'Open the course enrollment dialog');
    await this.click(this.enrollNowButton);
  }

  async fillEnrollmentDetails(address: string, phoneNumber: string): Promise<void> {
    await log('info', 'Fill in the course enrollment details');
    await this.fill(this.addressInput, address);
    await this.fill(this.phoneInput, phoneNumber);
  }

  async submitEnrollment(): Promise<void> {
    await log('info', 'Submit the course enrollment form');
    await this.click(this.enrollmentSubmitButton);
  }

  async cancelEnrollment(): Promise<void> {
    await log('info', 'Cancel the course enrollment');
    await this.click(this.cancelEnrollmentButton);
  }
}
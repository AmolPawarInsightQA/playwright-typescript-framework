import { test, expect } from '../fixtures/testFixtures';
import { env } from '../config/environment';

test.describe('Course enrollment', { tag: '@regression' }, () => {
  test('COURSE- Enroll in Playwright Automation course', async ({ page, pageNavigation, courseEnrollmentPage }) => {
    await pageNavigation.openLoginPage(env.courseAppUrl!);
    await pageNavigation.login(env.courseAppEmail!, env.courseAppPassword!);
    await expect(pageNavigation.welcomeMessage).toBeVisible();

    await courseEnrollmentPage.addPlaywrightCourseToCart();
    await courseEnrollmentPage.openCart();
    await expect(page).toHaveURL(/\/cart$/);

    await courseEnrollmentPage.openEnrollmentDialog();
    await expect(courseEnrollmentPage.enrollmentDialog).toBeVisible();
    await courseEnrollmentPage.fillEnrollmentDetails('123 Test Street, Test City', '5551234567');
    await courseEnrollmentPage.submitEnrollment();

    await expect(courseEnrollmentPage.orderConfirmation).toBeVisible();
    await expect(courseEnrollmentPage.orderConfirmation).toHaveText(/^Your order id is order-.+$/);

    await courseEnrollmentPage.cancelEnrollment();
    await expect(courseEnrollmentPage.enrollmentDialog).toBeHidden();
  });
});
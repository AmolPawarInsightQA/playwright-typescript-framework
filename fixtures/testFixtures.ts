import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AppointmentPage } from '../pages/AppointmentPage';
import { PageNavigation } from '../pages/pageNavigation';
import { CourseEnrollmentPage } from '../pages/CourseEnrollmentPage';

type FrameworkFixtures = {
  loginPage: LoginPage;
  appointmentPage: AppointmentPage;
  pageNavigation: PageNavigation;
  courseEnrollmentPage: CourseEnrollmentPage;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  appointmentPage: async ({ page }, use) => { await use(new AppointmentPage(page)); },
  pageNavigation: async ({ page }, use) => { await use(new PageNavigation(page)); },
  courseEnrollmentPage: async ({ page }, use) => { await use(new CourseEnrollmentPage(page)); }
});

export { expect } from '@playwright/test';

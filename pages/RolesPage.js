const { expect } = require('@playwright/test');
const UserPage=require('./UserPage');
const fs=require('fs');
const path=require('path');
const{verifyCSVDownload}=require('../utils/downloadUtils');

class RolesPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'RBAC Security Specification & Role Matrix' });
    this.exportBtn = page.getByText('Export Matrix CSV');
    this.backBtn = page.getByText('Back to Team Roaster'); // spelling as shown in the app
    this.confirmBtn = page.getByText('Confirm Roles & Finish Setup');
    this.currentStep = page.getByText(/current step/i).locator('..');
    this.usersHeading = page.getByRole('heading', { name: 'Add your team' });
    this.completeHeading = page.getByText('Organization Onboarding Complete');
    this.enterDashboardBtn = page.getByText('Enter Operations Dashboard');
    this.dashboardTitle = page.getByText('Operations dashboard', { exact: true });
    this.continuerole=page.locator("//button[normalize-space()='Continue to roles']");
  }

  async clickButton(name) {
    await this.page.getByRole('button', { name: name.trim() }).click();
  }

  async clickroles(){
    await this.continuerole.click();
  }
  async verifyPageOpen() {
    await expect(this.page).toHaveURL(/onboarding\/rbac/);
    await expect(this.heading).toBeVisible();
  }

  async verifyPageDetails() {
    await expect(this.heading).toBeVisible();
    await expect(this.exportBtn).toBeVisible();
    await expect(this.backBtn).toBeVisible();
    await expect(this.confirmBtn).toBeVisible();
  }

  async verifyCurrentStep(stepName) {
    await expect(this.currentStep).toContainText(stepName);
  }

  async verifyHeading(text) {
    await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
  }

  async exportMatrix() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.exportBtn.click();
    this.download = await downloadPromise;
  }

  async verifyMatrixDownloaded() {
   await verifyCSVDownload(this.download,1);
}

  async backToRoster() {
    await this.backBtn.click();
  }

  async verifyUsersPage() {
    await expect(this.usersHeading).toBeVisible();
  }

  async confirmRoles() {
    await this.confirmBtn.click();
  }

  async verifyOnboardingComplete() {
    await expect(this.completeHeading).toBeVisible();
  }

  async enterDashboard() {
    await this.enterDashboardBtn.click();
  }

  async verifyDashboard() {
    await expect(this.page).toHaveURL(/app\/dashboard/);
    await expect(this.dashboardTitle).toBeVisible();
  }

  async reachRolesStep(){
    const orgBtn=this.page.getByRole('button',{name:/^continue(?! to (users|role))/i});
    const fleetBtn=this.page.getByRole('button',{name:'Continue to Users & Roles'});

    await expect (this.heading.or(this.usersHeading).or(orgBtn).or(fleetBtn).first()).toBeVisible({timeout:15000});

    if(await orgBtn.isVisible()){
      await orgBtn.click();
      await expect(fleetBtn).toBeVisible();
}
if(await fleetBtn.isVisible()){
  await fleetBtn.click();
      await expect(this.usersHeading).toBeVisible();
}

if(await this.usersHeading.isVisible()){
  await new UserPage(this.page).addNewMember();
  await this.clickButton('Continue to roles');
}

await expect(this.heading).toBeVisible();
  }
}

module.exports = RolesPage;

import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("employee page testings", async ({ page }) => {
   await page.route("*/**/localhost:3000/employees", async (route) => {
    const json = [
      {
        name: "Andrew 13",
        country: "Japan",
        age: 67,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR8JU4E8qaWdC3uMWeYVIP8NBnhglkSB648RzR354sQQ&s=10",
        city: "tokyo",
      },
      {
        name: "Cheineese Travis Scott",
        country: "China",
        age: 33,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDzh6w9G4njxPKAe-zUHl1SRXv2O9X2lS-J2mvTWW7AM4P7M3B6BUA4Rw&s=10",
        city: "Beijing",
      },
      {
        name: "Big Chin Jonny",
        country: "Morocco",
        age: 45,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx4-T-1QC7AM_zvq2VrMwCemF2kBvGP9avmr51EZYedw&s=10",
        city: "Casablanca",
      },
      {
        name: "Miguelito",
        country: "Spain",
        age: 25,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSBEsCzy-zM_cR-8GAPXdE6yo_0w790WzA0wqXolVCTg&s=10",
        city: "barcelona",
      },
    ];
    await route.fulfill({ json });
  });
  await page.goto("http://localhost:5173/employees");

  // Click the get started link.
  await page
    .getByRole("list")
    .getByText("name of employee: Andrew 13photo:")
    .click();
  await expect(page
    .getByRole("list")
    .getByText("name of employee: Andrew 13")
    ).toContainText('Andrew 13')
});
test("map page testings", async ({ page }) => {
  await page.route("*/**/localhost:3000/map", async (route) => {
    const json = [
      {
        name: "Andrew 13",
        country: "Japan",
        age: 67,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR8JU4E8qaWdC3uMWeYVIP8NBnhglkSB648RzR354sQQ&s=10",
        city: "tokyo",
      },
      {
        name: "Cheineese Travis Scott",
        country: "China",
        age: 33,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDzh6w9G4njxPKAe-zUHl1SRXv2O9X2lS-J2mvTWW7AM4P7M3B6BUA4Rw&s=10",
        city: "Beijing",
      },
      ,
      {
        name: "Miguelito",
        country: "Spain",
        age: 25,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSBEsCzy-zM_cR-8GAPXdE6yo_0w790WzA0wqXolVCTg&s=10",
        city: "barcelona",
      },
      {
        name: "Big Chin Jonny",
        country: "Morocco",
        age: 45,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx4-T-1QC7AM_zvq2VrMwCemF2kBvGP9avmr51EZYedw&s=10",
        city: "Casablanca",
      }
    ];
    await route.fulfill({ json });
  });
   await page.goto('http://localhost:5173/map')
  await page.locator('.leaflet-marker-icon[title*="tokyo"]').click()
  await page.waitForSelector('.leaflet-popup')
  const popup=  page.locator('.leaflet-popup').filter({hasText:"Andrew 13's info:Name: Andrew 13Country: JapanAge: 67Photo:×"
})
  await expect(popup).toBeVisible()
  await expect(popup).toContainText("Andrew 13's info:Name: Andrew 13Country: JapanAge: 67Photo:×")
});

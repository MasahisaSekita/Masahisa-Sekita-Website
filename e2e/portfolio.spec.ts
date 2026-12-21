import { test, expect } from "@playwright/test";

test.describe("Masahisa Sekita Portfolio — End-to-End Suite", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders page metadata, navbar, and hero section with interactive canvas", async ({
    page,
  }) => {
    await expect(page).toHaveTitle(/Masahisa Sekita — Full-Stack Developer/);

    // Navbar navigation links
    const header = page.locator("header");
    await expect(header).toBeVisible();
    await expect(header.getByRole("link", { name: "Work" })).toHaveAttribute(
      "href",
      "#work"
    );
    await expect(
      header.getByRole("link", { name: "Experience" })
    ).toHaveAttribute("href", "#experience");
    await expect(header.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact"
    );

    // Hero content & canvas vector field
    await expect(
      page.getByRole("heading", {
        name: /Hello, I'm Masahisa\.\s*I'm a fullstack developer\./i,
      })
    ).toBeVisible();
    await expect(
      page.getByText(
        /I build AI-driven automation, serverless cloud backends, and resilient data pipelines/i
      )
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /View Resume/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");
    await expect(
      page.getByRole("link", { name: /Download Resume/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");
    await expect(page.locator("canvas")).toBeVisible();
  });

  test("renders all 5 selected systems & projects with external links and visual previews", async ({
    page,
  }) => {
    const workSection = page.locator("section#work");
    await expect(workSection).toBeVisible();
    await expect(
      workSection.getByRole("heading", { name: /Selected Systems & Projects/i })
    ).toBeVisible();

    const projectCards = workSection.locator("article");
    await expect(projectCards).toHaveCount(5);

    // Verify Project 01 - Digger Rick
    await expect(
      workSection.getByRole("heading", {
        name: "Digger Rick — Serverless Web Game",
      })
    ).toBeVisible();
    await expect(
      workSection.getByRole("link", { name: /Repository/i }).first()
    ).toHaveAttribute("href", "https://github.com/MasahisaSekita/Digger-Rick");
    await expect(
      workSection.getByRole("link", { name: /Live Site/i }).first()
    ).toHaveAttribute("href", "https://digger-rick.vercel.app");

    // Verify Project 02 - Course Matrix
    await expect(
      workSection.getByRole("heading", {
        name: "AI Academic Planner (Course Matrix)",
      })
    ).toBeVisible();

    // Verify Project 03 - Apache Superset
    await expect(
      workSection.getByRole("heading", {
        name: "Apache Superset Dependency Modernization",
      })
    ).toBeVisible();

    // Verify Project 05 - PT. Lajurkarsa Global Industri & Thrill Bicycles Platforms + both live links
    await expect(
      workSection.getByRole("heading", {
        name: "PT. Lajurkarsa Global Industri & Thrill Bicycles Platforms",
      })
    ).toBeVisible();

    const ptLgiProjectLink = workSection
      .getByRole("link", { name: /PT\. LGI Site/i })
      .first();
    await expect(ptLgiProjectLink).toHaveAttribute(
      "href",
      "https://pt-lgi-website.vercel.app/"
    );

    const thrillProjectLink = workSection
      .getByRole("link", { name: /Thrill Bicycles/i })
      .first();
    await expect(thrillProjectLink).toHaveAttribute(
      "href",
      "https://thrillwheels.com/"
    );
  });

  test("renders engineering principles section with 3 core values", async ({
    page,
  }) => {
    const principlesSection = page.locator("section#principles");
    await expect(principlesSection).toBeVisible();
    await expect(
      principlesSection.getByRole("heading", { name: "Clarity in Architecture" })
    ).toBeVisible();
    await expect(
      principlesSection.getByRole("heading", { name: "Resilience by Design" })
    ).toBeVisible();
    await expect(
      principlesSection.getByRole("heading", {
        name: "Integrity in Data & Security",
      })
    ).toBeVisible();
  });

  test("renders experience & contributions with PT. LGI and Thrill Bicycles links", async ({
    page,
  }) => {
    const expSection = page.locator("section#experience");
    await expect(expSection).toBeVisible();

    const expCards = expSection.locator("article");
    await expect(expCards).toHaveCount(3);

    await expect(
      expSection.getByRole("heading", { name: "YOBOLabs.ai" })
    ).toBeVisible();
    await expect(
      expSection.getByRole("heading", {
        name: "PT. Lajurkarsa Global Industri",
      })
    ).toBeVisible();
    await expect(
      expSection.getByRole("heading", {
        name: "Apache Superset (Open Source)",
      })
    ).toBeVisible();

    // Check dual links on PT. Lajurkarsa Global Industri experience card
    await expect(
      expSection.getByRole("link", { name: /PT\. LGI Site/i })
    ).toHaveAttribute("href", "https://pt-lgi-website.vercel.app/");
    await expect(
      expSection.getByRole("link", { name: /Thrill Bicycles/i })
    ).toHaveAttribute("href", "https://thrillwheels.com/");
  });

  test("renders technical competencies across all 5 skill categories", async ({
    page,
  }) => {
    const skillsSection = page.locator("section#skills");
    await expect(skillsSection).toBeVisible();

    const expectedCategories = [
      "Languages",
      "Frameworks & Testing",
      "Cloud & DevOps",
      "Databases & Security",
      "AI & Data",
    ];

    for (const category of expectedCategories) {
      await expect(
        skillsSection.getByText(category, { exact: true })
      ).toBeVisible();
    }
  });

  test("renders contact section, supports email copy button, and renders footer", async ({
    page,
    context,
    browserName,
  }) => {
    if (browserName === "chromium") {
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    }

    const contactSection = page.locator("section#contact");
    await expect(contactSection).toBeVisible();

    const emailLink = contactSection.getByRole("link", {
      name: "masahisasekita@gmail.com",
    });
    await expect(emailLink).toHaveAttribute(
      "href",
      "mailto:masahisasekita@gmail.com"
    );

    // Click copy email button and verify confirmation UI
    const copyButton = contactSection.getByRole("button", {
      name: /Copy Address/i,
    });
    await copyButton.click();
    await expect(
      contactSection.getByText(/Copied to clipboard/i)
    ).toBeVisible();

    // Verify LinkedIn, GitHub & Resume links
    await expect(
      contactSection.getByRole("link", { name: /LinkedIn/i })
    ).toHaveAttribute("href", "https://www.linkedin.com/in/masahisa-sekita-57a7a8148/");
    await expect(
      contactSection.getByRole("link", { name: /GitHub/i })
    ).toHaveAttribute("href", "https://github.com/MasahisaSekita");
    await expect(
      contactSection.getByRole("link", { name: /^Resume$/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");
    await expect(
      contactSection.getByRole("link", { name: /Download Resume/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");

    // Footer & Back to Top button
    const footer = page.locator("footer");
    await expect(footer).toContainText("Masahisa Sekita. All rights reserved.");
    await expect(
      footer.getByRole("button", { name: /Back to Top/i })
    ).toBeVisible();
  });

  test("renders /resume page with action buttons and serves downloadable PDF", async ({
    page,
    request,
  }) => {
    await page.locator("header").getByRole("link", { name: /^Resume$/i }).click();
    await expect(page).toHaveURL(/\/resume$/);
    await expect(page).toHaveTitle(/Resume — Masahisa Sekita/);

    await expect(
      page.getByRole("heading", { name: "Masahisa Sekita" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Download PDF/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");
    await expect(
      page.getByRole("link", { name: /Open PDF/i })
    ).toHaveAttribute("href", "/Masahisa-Sekita-Resume.pdf");
    await expect(
      page.getByRole("button", { name: /Print/i })
    ).toBeVisible();

    await expect(
      page.getByText("Digger Rick — Serverless Web Game")
    ).toBeVisible();

    const pdfResponse = await request.get("/Masahisa-Sekita-Resume.pdf");
    expect(pdfResponse.status()).toBe(200);
    expect(pdfResponse.headers()["content-type"]).toContain("application/pdf");
  });

  test("serves SVG, ICO, and Apple Touch favicons cleanly", async ({
    page,
    request,
  }) => {
    const iconLinks = page.locator('head link[rel="icon"]');
    expect(await iconLinks.count()).toBeGreaterThan(0);

    const faviconIco = await request.get("/favicon.ico");
    expect(faviconIco.status()).toBe(200);

    const iconSvg = await request.get("/icon.svg");
    expect(iconSvg.status()).toBe(200);
    expect(iconSvg.headers()["content-type"]).toContain("image/svg+xml");

    const appleIcon = await request.get("/apple-icon.png");
    expect(appleIcon.status()).toBe(200);
    expect(appleIcon.headers()["content-type"]).toContain("image/png");
  });
});

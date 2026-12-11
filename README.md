# Ever Ours · POC-01

Ever Ours is a disposable prototype for checking whether a small website can be hosted free on GitHub Pages and installed on two iPhone 14 devices. Version **v0.0.2** uses plain HTML, CSS and JavaScript. The browser loads all assets from the same site, including Manrope and the app icons.

## Publish with GitHub Pages

1. Review the pull request on GitHub and merge it into `main` when you are ready. The public repository and published site are visible to anyone, so use fictional data only.
2. Open the repository's **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then select **Save**. A public repository can use GitHub Pages on GitHub Free.
4. Wait for GitHub to finish publishing. Open **Settings → Pages** again and use **Visit site** or copy the HTTPS address shown there. For this repository, the standard address is `https://bdnt5mjsn5-ops.github.io/ever-ours-poc/`.
5. Open that address and check that **Home**, **Dates** and **Settings** load. In a normal browser tab, Settings should say **Standalone mode · Not detected**.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Install and check on both iPhone 14 devices

Complete the following on each phone, using the same published HTTPS address.

1. Open the site in **Safari** and go to **Home**.
2. Open Safari's **Share** menu and choose **Add to Home Screen**. If you see **Open as Web App**, turn it on. Tap **Add**. Safari menu labels and placement can vary by iOS version. If the action is missing, scroll down in the Share menu and check **Edit Actions**.
3. Launch **Ever Ours** from its Home Screen icon. Confirm that the icon has a burgundy background with two overlapping circles. Open **Settings** and confirm that the version is **v0.0.2**, standalone mode is **Detected**, and the viewport and connection status are visible.
4. Open **Dates**. Tap **Add idea** with an empty field and confirm that the validation message appears. Type a fictional idea and submit it. Confirm the idea appears, and check that the field and button remain reachable while the keyboard is open.
5. Refresh the site in Safari and check that the added idea is gone. Check the other phone independently. An idea added on one phone should never appear on the other.
6. Record each phone's iOS version, whether the icon appeared, whether launch from the icon reported standalone mode, and any problems with the layout or keyboard.

[Apple’s iPhone web app instructions](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios)

## Test a deployment update on existing installations

This experiment checks whether both iPhone 14 devices receive v0.0.2 through GitHub Pages using their existing Ever Ours Home Screen icons.

1. Before merging, open Ever Ours from the existing Home Screen icon on each phone. Record the version shown in **Settings** as the baseline.
2. After merging, wait for the GitHub Pages deployment to finish. Open the published site in a regular Safari tab and confirm that **Settings** shows **v0.0.2** and **Home** shows **Every little moment matters.** This confirms the new content is being served.
3. On each phone, use the existing Home Screen icon. Confirm the new reminder, the new version, and **Standalone mode · Detected**. Keep the existing installation in place.
4. If a phone still shows the old content, record that result. Close the web app from the iPhone App Switcher and reopen it from the same icon. Record whether it updated on first launch, after reopening, or was still showing the old content. Note the iOS version and the time of each check. Browser and GitHub Pages caching can delay updates.

## Prototype behavior

- Date ideas added through the form live in the current page only. A full reload clears them.
- There is no service worker. The prototype has no app-managed cache or offline browsing or editing. Browser and GitHub Pages caching can still affect how quickly changes appear. If iPhone testing identifies a service-worker requirement, evaluate that separately.
- The connection indicator reflects the browser's reported network state and does not measure GitHub Pages reachability. The viewport uses the visible area in CSS pixels when the browser exposes it.
- Manrope is bundled as a Latin variable WOFF2 from Fontsource v5.2.8. The [SIL Open Font License](./fonts/OFL-Manrope.txt) is included. System fonts supply characters outside the bundled subset.

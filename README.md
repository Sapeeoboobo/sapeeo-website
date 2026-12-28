# SAPEEO Beauty Lab website

## 1. Put the files on GitHub
1. Sign in as Sapeeoboobo and create a repository named `sapeeo-website`, with "Add a README" ticked.
2. Unzip this package. Choose Add file > Upload files, then drag in everything INSIDE the folder (index.html, admin, assets, content). Commit.

## 2. Connect Netlify
Add new project > Import an existing project > GitHub > sapeeo-website.
Leave the build command empty, publish directory `.`, then Deploy.

## 3. Turn on admin login
1. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App.
   - Homepage URL: your Netlify site address
   - Authorization callback URL: https://api.netlify.com/auth/done
2. Copy the Client ID and generate a Client Secret.
3. Netlify > your project > Project configuration > Access & security > OAuth > Install provider > GitHub. Paste both.
Never share the Client Secret or put it in your files.

## 4. Edit your site
Open your-site-address/admin, log in with GitHub, edit, then press Publish. Changes show after a minute or two.

Photos: JPG or PNG. Videos: MP4, short, under 10MB.

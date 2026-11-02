import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
const root = process.cwd();
const check = (condition, message) => { if(!condition) throw Error(message); console.log("PASS",message); };
const relative = (file) => path.join(root,file);
const routes = ["/", "/login", "/register", "/membership", "/jobs", "/how-it-works", "/blog", "/blog/[slug]", "/contact", "/privacy", "/terms"];
for (const route of routes) { const pathToPage = route === "/" ? "src/app/page.tsx" : `src/app${route}/page.tsx`; check(existsSync(relative(pathToPage)), `Route ${route}`); }
check(existsSync(relative(".env.example")), "Environment example exists");
check(existsSync(relative("README.md")), "Installation instructions exist");
check(existsSync(relative("public/images/freelancer-hero.webp")), "Local hero image exists");
const glob=(dir) => readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?glob(path.join(dir,e.name)):[path.join(dir,e.name)]);
const files=glob(relative("src")).filter(f=>/\.tsx?$/.test(f));
const source=files.map(f=>readFileSync(f,"utf8")).join("\n");
const refs = [...source.matchAll(/(?:src|image):?\s*=?\s*["'](\/images\/[^"']+)["']/g)].map(m=>m[1]);
for (const ref of new Set(refs)) check(existsSync(relative(`public${ref}`)),`Image ${ref}`);
const allAssets = readdirSync(relative('public/images'));
check(allAssets.length>=6,"At least six original local image assets");
check(allAssets.every(f=>statSync(relative(`public/images/${f}`)).size>1000),"Image assets nonempty");
for (const section of ["Hero","TrustStrip","WorkProcess","Steps","WorkCards","Pricing","Stats","Faq","Community","Announcements","Payments","Newsletter"]){check(existsSync(relative(`src/components/home/${section}.tsx`)),`${section} component exists`);}
console.log(`\nValidated ${routes.length} page routes, ${files.length} TS/TSX files and ${allAssets.length} local image assets.`);

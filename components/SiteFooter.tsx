import type { FC } from "react";
import { Cz } from "./Cz";
import {
  CONTACT_EMAIL,
  DEKONSTRUKCE_URL,
  GITHUB_URL,
  INSPIRATION_URL,
} from "@/lib/site";

const [emailLocal, emailDomain] = CONTACT_EMAIL.split("@");

export const SiteFooter: FC = () => (
  <footer className="site-footer" id="kontakt">
    <div className="site-footer__inner">
      <div className="site-footer__org">
        <a
          className="link link--ink site-footer__brand"
          href={DEKONSTRUKCE_URL}
        >
          Dekonstrukce státu
        </a>{" "}
        <a className="link link--muted" href={GITHUB_URL}>
          GitHub
        </a>{" "}
        <a className="link link--mono" href={`mailto:${CONTACT_EMAIL}`}>
          {emailLocal}@<wbr />
          {emailDomain}
        </a>
      </div>{" "}
      <Cz>
        <p className="site-footer__credit">
          Za inspiraci děkujeme{" "}
          <a className="link link--muted" href={INSPIRATION_URL}>
            vyzvaklimatologu.cz
          </a>
          .
        </p>
      </Cz>
    </div>
  </footer>
);

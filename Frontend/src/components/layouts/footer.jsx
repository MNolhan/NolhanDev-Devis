import GithubIcon from "../icon/github-icon";
import LinkedinIcon from "../icon/linkedin-icon";
import ArrowUpIcon from "../icon/arrowup-icon";

export default function Footer() {
  return (
    <div className="footer">
        <div className="footercontainer">
            <footer className="footer__content" id="footer">
                
                <div className="footer__credit">
                    <span className="footer__credit-text">Nolhan</span>
                    <span className="footer__credit-accent">Dev</span>
                    <span className="footer__credit-text">. - © 2026</span>
                </div>

                <div className="footer__social">
                    <a
                        href="https://www.linkedin.com/in/nolhan-marteau-03455a2ab/"
                        className="footer__social-link"
                    >
                        <LinkedinIcon />
                    </a>
                    <a href="https://github.com/MNolhan" className="footer__social-link">
                        <GithubIcon />
                    </a>
                </div>

                <div className="footer__nav">
                    <a href="#" className="footer__nav-link">
                        Haut de page <ArrowUpIcon />
                    </a>
                </div>

            </footer>
        </div>
    </div>
  )
}

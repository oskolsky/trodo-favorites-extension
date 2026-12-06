const HOW_IT_WORKS_URL = '/pages/how-it-works.html'
const LINKEDIN_URL = 'https://www.linkedin.com/in/oskolsky/'
const PRIVACY_POLICY_URL = '/pages/privacy-policy.html'

export const Footer = () => {
    return (
        <footer className="border-t border-divider px-5 py-3">
            <div className="flex items-center justify-between gap-3 text-[13px] text-text-secondary">
                <a href={PRIVACY_POLICY_URL} target="_blank" rel="noreferrer" className="hover:text-accent">
                    Privacy
                </a>
                <a href={HOW_IT_WORKS_URL} target="_blank" rel="noreferrer" className="hover:text-accent">
                    How it works
                </a>
                <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Contact author on LinkedIn"
                    className="hover:text-accent"
                >
                    Contact
                </a>
            </div>
        </footer>
    )
}

import abcBankLogo from "../../images/abc-bank-logo.png";

export default function Welcome(props: { onLogin: () => void }) {
    const { onLogin } = props;

    return (
        <div className="bank-welcome-page">
            <div className="bank-welcome-card">
                <img
                    className="bank-welcome-logo"
                    src={abcBankLogo}
                    alt="ABC Bank Logo"
                />
                <h1 className="bank-welcome-title">ABC Bank</h1>
                <p className="bank-welcome-subtitle">
                    Welcome to ABC Bank &ndash; Secure Online Banking
                </p>
                <button
                    className="bank-welcome-login-btn"
                    onClick={onLogin}
                >
                    Login
                </button>
                <div className="bank-welcome-footer">
                    <div className="bank-security-badge">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span>256-bit SSL Encrypted</span>
                    </div>
                    <p className="bank-copyright">
                        &copy; {new Date().getFullYear()} ABC Bank. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}

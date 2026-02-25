import { useState } from "react";
import { getKcClsx } from "keycloakify/login/lib/kcClsx";
import { customMessages } from "../customMessages";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Terms(
    props: PageProps<Extract<KcContext, { pageId: "terms.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { kcClsx } = getKcClsx({
        doUseDefaultCss,
        classes
    });

    const { msgStr } = i18n;

    const { url } = kcContext;

    const [agreed, setAgreed] = useState(false);

    // Use the custom long terms message
    const termsHtml = customMessages.en.termsText;
    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={false}
            headerNode={
                <span className="bank-welcome-text">
                    Terms of Use
                </span>
            }
        >
            <div id="kc-terms-text" dangerouslySetInnerHTML={{ __html: termsHtml }} />
            <label className="bank-terms-agree">
                <input
                    type="checkbox"
                    checked={agreed}
                    onChange={e => setAgreed(e.target.checked)}
                />
                <span>I have read and agree to the Terms &amp; Conditions.</span>
            </label>
            <form
                className="form-actions"
                action={url.loginAction}
                method="POST"
            >
                <div className="bank-terms-buttons">
                    <input
                        className={kcClsx(
                            "kcButtonClass",
                            "kcButtonPrimaryClass",
                            "kcButtonBlockClass",
                            "kcButtonLargeClass"
                        )}
                        name="accept"
                        id="kc-accept"
                        type="submit"
                        disabled={!agreed}
                        value={msgStr("doAccept")}
                    />
                    <input
                        className={kcClsx(
                            "kcButtonClass",
                            "kcButtonDefaultClass",
                            "kcButtonBlockClass",
                            "kcButtonLargeClass"
                        )}
                        name="cancel"
                        id="kc-decline"
                        type="submit"
                        value={msgStr("doDecline")}
                    />
                </div>
                <p className="bank-terms-notice">
                    By declining, you will be redirected back to the login page.
                </p>
            </form>
        </Template>
    );
}

import type { PageProps } from "keycloakify/login/pages/PageProps";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Error(
    props: PageProps<Extract<KcContext, { pageId: "error.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { message, client, skipLink, url } = kcContext;

    const { msg } = i18n;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={false}
            headerNode={
                <span className="bank-welcome-text">
                    {msg("errorTitle")}
                </span>
            }
        >
            <div id="kc-error-message">
                <p
                    className="instruction"
                    dangerouslySetInnerHTML={{
                        __html: kcSanitize(message.summary)
                    }}
                />
                {!skipLink && (
                    <div className="bank-error-actions">
                        {client !== undefined &&
                            client.baseUrl !== undefined && (
                                <a
                                    id="backToApplication"
                                    href={client.baseUrl}
                                >
                                    {msg("backToApplication")}
                                </a>
                            )}
                        <a
                            className="bank-error-login-link"
                            href={url.loginUrl}
                        >
                            {msg("backToLogin")}
                        </a>
                    </div>
                )}
            </div>
        </Template>
    );
}

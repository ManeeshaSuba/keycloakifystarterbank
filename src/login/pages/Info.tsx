import { useState, useEffect } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Info(
    props: PageProps<Extract<KcContext, { pageId: "info.ftl" }>, I18n>
) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { advancedMsgStr, msg } = i18n;

    const {
        messageHeader,
        message,
        requiredActions,
        skipLink,
        pageRedirectUri,
        actionUri,
        client,
        url
    } = kcContext;

    const isSuccess = message.type === "success";

    const redirectUrl = pageRedirectUri ?? client.baseUrl ?? url.loginUrl;

    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (!isSuccess) return;

        const interval = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    window.location.href = redirectUrl;
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isSuccess, redirectUrl]);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            displayMessage={false}
            headerNode={
                <span className="bank-welcome-text">
                    {messageHeader
                        ? advancedMsgStr(messageHeader)
                        : isSuccess
                          ? "Registration Successful"
                          : message.summary}
                </span>
            }
        >
            <div id="kc-info-message">
                {isSuccess ? (
                    <>
                        <div className="bank-success-icon">
                            <svg
                                width="48"
                                height="48"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#16a34a"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                        </div>
                        <p className="bank-success-message">
                            Your account has been created successfully.
                        </p>
                        <p className="bank-countdown">
                            Redirecting to login in{" "}
                            <strong>{countdown}</strong> second
                            {countdown !== 1 ? "s" : ""}...
                        </p>
                        <div className="bank-info-actions">
                            <a href={redirectUrl}>
                                Go to Login
                            </a>
                        </div>
                    </>
                ) : (
                    <>
                        <p
                            className="instruction"
                            dangerouslySetInnerHTML={{
                                __html: kcSanitize(
                                    (() => {
                                        let html = message.summary?.trim();
                                        if (requiredActions) {
                                            html += " <b>";
                                            html += requiredActions
                                                .map(ra =>
                                                    advancedMsgStr(
                                                        `requiredAction.${ra}`
                                                    )
                                                )
                                                .join(", ");
                                            html += "</b>";
                                        }
                                        return html;
                                    })()
                                )
                            }}
                        />
                        {(() => {
                            if (skipLink) return null;
                            if (pageRedirectUri) {
                                return (
                                    <div className="bank-info-actions">
                                        <a href={pageRedirectUri}>
                                            {msg("backToApplication")}
                                        </a>
                                    </div>
                                );
                            }
                            if (actionUri) {
                                return (
                                    <div className="bank-info-actions">
                                        <a href={actionUri}>
                                            {msg("proceedWithAction")}
                                        </a>
                                    </div>
                                );
                            }
                            if (client.baseUrl) {
                                return (
                                    <div className="bank-info-actions">
                                        <a href={client.baseUrl}>
                                            {msg("backToApplication")}
                                        </a>
                                    </div>
                                );
                            }
                        })()}
                    </>
                )}
            </div>
        </Template>
    );
}

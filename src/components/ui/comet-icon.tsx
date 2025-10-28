import React, { forwardRef } from "react";
import "../../styles/comet-icon.css";

export const CometIcon = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ }, ref) => {
    return (
        <div className="body-icon position" ref={ref}>
            <div className="position tail">
                <div id="back-expand-box">
                    <div className="back-expand-animation position back-expand"></div>
                    <div className="back-expand-animation position back-expand-2"></div>
                    <div className="back-expand-animation position back-expand-3"></div>
                    <div className="back-expand-animation position back-expand-4"></div>
                    <div className="back-expand-animation position back-expand-5"></div>
                </div>

                <div className="tail-back"></div>

                <div className="position fire">
                    <div className="fire-tail-box">
                        <div className="fire-back">
                            <div className="flame-1 first-flame">
                                <div className="flame-out-1"></div>
                                <div className="flame-out-2"></div>
                            </div>

                            <div className="flame-2 second-flame"></div>

                            <div className="flame-1 third-flame">
                                <div className="flame-out-1 delay"></div>
                                <div className="flame-out-2 delay"></div>
                            </div>

                            <div className="flame-2 fourth-flame"></div>

                            <div className="flame-1 fifth-flame">
                                <div className="flame-out-1 delay-2"></div>
                                <div className="flame-out-2 delay-2"></div>
                            </div>

                            <div className="flame-2 sixth-flame"></div>

                            <div className="flame-1 seventh-flame">
                                <div className="flame-out-1 delay-3"></div>
                                <div className="flame-out-2 delay-3"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="position comet">
                <div className="position crater crater-1"></div>
                <div className="position crater crater-2"></div>
                <div className="position crater crater-3"></div>
                <div className="position crater crater-4"></div>
                <div className="position crater crater-5"></div>
                <div className="position crater crater-6"></div>
            </div>
        </div>
    );
});

CometIcon.displayName = "CometIcon";

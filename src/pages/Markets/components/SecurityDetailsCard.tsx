import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SecurityDetailsCardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  securityDetail: any;
  symbol: string;
}

const SecurityDetailsCard: React.FC<SecurityDetailsCardProps> = ({
  securityDetail,
  symbol,
}) => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Security Information</CardTitle>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate(`/participants/offers/${symbol}`)}
          >
            Info
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Security Info */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Basic Information
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Security Code
              </p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.code}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Security Type
              </p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.security_type}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Issuer Type</p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.issuer_type}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Market Type</p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.market_type}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Offering Type
              </p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.offering_type}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Market Cap</p>
              <p className="font-semibold text-foreground">
                ₦
                {(securityDetail.market_data.market_cap / 1000000000).toFixed(
                  2,
                )}
                B
              </p>
            </div>
          </div>
        </div>

        {/* Equity Information */}
        {securityDetail.security.equity && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Equity Details
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Equity Type
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.equity.equity_type}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Total Issued Shares
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.equity.total_issued_shares.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Shares to be Listed
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.equity.shares_to_be_listed.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Price</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.equity.price.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Min Amount</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.equity.min_amount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Max Amount</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.equity.max_amount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Voting Right
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.equity.voting_right ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Dividend Right
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.equity.dividend_right ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Use of Proceeds
                </p>
                <p className="font-semibold text-foreground text-sm">
                  {securityDetail.security.equity.use_of_proceeds}
                </p>
              </div>
            </div>
            {securityDetail.security.equity.valuation && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs font-semibold text-muted-foreground mb-3">
                  Valuation
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Pre-Money Valuation
                    </p>
                    <p className="font-semibold text-foreground">
                      ₦
                      {(
                        securityDetail.security.equity.valuation
                          .pre_money_valuation / 1000000000
                      ).toFixed(2)}
                      B
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Post-Money Valuation
                    </p>
                    <p className="font-semibold text-foreground">
                      ₦
                      {(
                        securityDetail.security.equity.valuation
                          .post_money_valuation / 1000000000
                      ).toFixed(2)}
                      B
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Valuation Basis
                    </p>
                    <p className="font-semibold text-foreground">
                      {securityDetail.security.equity.valuation.valuation_basis}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Debt Information */}
        {securityDetail.security.debt && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Debt Details
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Debt Type</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.debt_type}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Coupon Type
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.coupon_type}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Coupon Rate
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.coupon_rate
                    ? `${securityDetail.security.debt.coupon_rate}%`
                    : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Duration Type
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.duration_type}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Debt Amount
                </p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.debt.debt_amount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Total Par</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.debt.total_par.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Maturity Date
                </p>
                <p className="font-semibold text-foreground">
                  {new Date(
                    securityDetail.security.debt.maturity_date,
                  ).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Credit Score
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.credit_score || "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Callable</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.is_callable ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Convertible
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.is_convertible ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Has Underwriter
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.debt.has_underwriter ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bond Information */}
        {securityDetail.security.bond && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Bond Details
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Bond Name</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Face Value</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.bond.face_value.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Currency</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.currency}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Coupon Rate
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.coupon_rate
                    ? `${securityDetail.security.bond.coupon_rate}%`
                    : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Min Amount</p>
                <p className="font-semibold text-foreground">
                  ₦{securityDetail.security.bond.min_amount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Start Time</p>
                <p className="font-semibold text-foreground">
                  {new Date(
                    securityDetail.security.bond.start_time,
                  ).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">End Time</p>
                <p className="font-semibold text-foreground">
                  {new Date(
                    securityDetail.security.bond.end_time,
                  ).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Maturity Date
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.maturity_date
                    ? new Date(
                        securityDetail.security.bond.maturity_date,
                      ).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Total Supply
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.total_supply.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Convertible
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.is_convertible ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Callable</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.is_callable ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Puttable</p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.bond.is_puttable ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Documents */}
        {securityDetail.security.documents && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Documents
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {securityDetail.security.documents
                .certificate_of_incorporation_url && (
                <a
                  href={
                    securityDetail.security.documents
                      .certificate_of_incorporation_url
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Certificate of Incorporation
                  </p>
                </a>
              )}
              {securityDetail.security.documents.memorandum_articles_url && (
                <a
                  href={
                    securityDetail.security.documents.memorandum_articles_url
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Memorandum & Articles
                  </p>
                </a>
              )}
              {securityDetail.security.documents.board_resolution_url && (
                <a
                  href={securityDetail.security.documents.board_resolution_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Board Resolution
                  </p>
                </a>
              )}
              {securityDetail.security.documents.legal_opinion_url && (
                <a
                  href={securityDetail.security.documents.legal_opinion_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Legal Opinion
                  </p>
                </a>
              )}
              {securityDetail.security.documents.due_diligence_report_url && (
                <a
                  href={
                    securityDetail.security.documents.due_diligence_report_url
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Due Diligence Report
                  </p>
                </a>
              )}
              {securityDetail.security.documents.audited_docs_url && (
                <a
                  href={securityDetail.security.documents.audited_docs_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Audited Documents
                  </p>
                </a>
              )}
              {securityDetail.security.documents.credit_rating_letter_url && (
                <a
                  href={
                    securityDetail.security.documents.credit_rating_letter_url
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <p className="text-sm font-semibold text-primary">
                    Credit Rating Letter
                  </p>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Legal Information */}
        {securityDetail.security.legal && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Legal Information
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Shareholders Agreement
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.legal.has_shareholders_agreement
                    ? "Yes"
                    : "No"}
                </p>
                {securityDetail.security.legal.has_shareholders_agreement &&
                  securityDetail.security.legal.shareholders_agreement_url && (
                    <a
                      href={
                        securityDetail.security.legal.shareholders_agreement_url
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline mt-1 block"
                    >
                      View Document
                    </a>
                  )}
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Pending Litigation
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.legal.pending_litigation
                    ? "Yes"
                    : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Regulatory Sanction
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.legal.regulatory_sanction
                    ? "Yes"
                    : "No"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  KYC Completed
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.legal.kyc_completed ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Audit Information */}
        {securityDetail.security.audit && (
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">
              Audit Information
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Financial Audit
                </p>
                <p className="font-semibold text-foreground">
                  {securityDetail.security.audit.has_financial_audit
                    ? "Yes"
                    : "No"}
                </p>
              </div>
              {securityDetail.security.audit.has_financial_audit && (
                <>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Years Covered
                    </p>
                    <p className="font-semibold text-foreground">
                      {securityDetail.security.audit.years_covered || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">
                      Auditor Name
                    </p>
                    <p className="font-semibold text-foreground">
                      {securityDetail.security.audit.auditor_name || "N/A"}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SecurityDetailsCard;

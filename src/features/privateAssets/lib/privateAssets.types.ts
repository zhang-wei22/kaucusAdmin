export interface PrivateAssetItem {
    aum: number | null;
    issuer_id: number;
    market_type: string | null;
    name: string | null;
    sector: string | null;
    security_id: number;
    target_return: number | null;
    total_investors: number | null;
}

export interface PrivateAssetsListResponse {
    data: PrivateAssetItem[];
    limit: number;
    page: number;
    total: number;
}

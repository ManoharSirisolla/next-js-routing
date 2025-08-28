export default async function  ProductReview({ 
    params,
}: {
    params: Promise<{  reviewId: string ; productId: string;}>;
}) {
    const { productId, reviewId } = await params;

    return (
        <h1>
            Review{reviewId} for Product{productId}
        </h1>
    )
}
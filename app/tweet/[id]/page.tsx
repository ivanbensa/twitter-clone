interface TweetPageProps {
    params: Promise<{ id: string }>;
}

export default async function TweetPage({ params }: TweetPageProps) {
    const { id } = await params;

    return <h1>Tweet ID: {id}</h1>;
}
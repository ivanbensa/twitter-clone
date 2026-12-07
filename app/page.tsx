import MyTweets from "@/components/MyTweets";

export default function HomePage() {
    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
            <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                📝 Latest Tweets
            </h1>
            <MyTweets />
        </main>
    );
}
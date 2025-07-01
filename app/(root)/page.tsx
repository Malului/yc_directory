import StartupCard, { StartupTypeCard } from "@/components/StartupCard";
import SearchForm from "../../components/SearchForm";

import Link from "next/link";
import { type SanityDocument } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { STARTUP_QUERY } from '@/sanity/lib/queries'



export default async function Home({ searchParams}: { searchParams: Promise<{ query?: string }>}) {
  const query = ( await searchParams).query;
  
  const options = { next: { revalidate: 60 } };

  const posts = await client.fetch(STARTUP_QUERY, {}, options);

  console.log(JSON.stringify(posts, null, 2));

//   const posts = [ { 
//     _createdAt: new Date(),
//     author: { _id: 1, name: 'Kuluta' },
//     views: 99,
//     _id: 1,
//     description: 'This is the description',
//     image: 'https://convoyofhope.org/wp-content/uploads/2023/12/12-01-23-Kenya-Somalia-Flood-DS-WhatsApp-Image-2023-12-01-at-8.53.04-AM.jpg',
//     category: 'Robots',
//     title: 'We Robots'
//   },
// ]


  return (
    <>
      <section className="pink_container">
        <h1 className="heading">
          Pitch your Startup, <br />
          Connect with Enterprenuers
        </h1>

        <p className="sub-heading !max-w-3xl">
          Submit Ideas, Vote on Pitches, and Get Notified in Virtual Competion
        </p>

        <SearchForm query={query}/>
      </section>

      <section className="section_container ">
          <p className="text-30-semibold">
              {query ? `Search results for "${query}"` : 'All Startups'}
          </p>

          <ul className="mt-7 card_grid">
            {posts?.length > 0 ?  (
              posts.map( (post: StartupTypeCard) => (
                <StartupCard key={post?._id} post={post} />
              ))
            ) : (
              <p className='no-results'>
                  No Startups found
              </p>
            )}
          </ul>
      </section>

      </>
  )
}
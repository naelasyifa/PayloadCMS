'use server'
import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'
import configPromise from '@payload-config'
import Image from 'next/image'
import { Course, Media, Participation } from '@/payload-types'
import Link from 'next/link'
import { getUser } from '../actions/getUser'
import ResumeButton from './course/[courseId]/components/ResumeButton'

const page = async () => {
  const payload = await getPayload({ config: configPromise })

  // get the user
  const user = await getUser()

  // get courses
  let courses: Course[] = []

  try {
    const coursesRes = await payload.find({
      collection: 'Courses',
      limit: 10,
      overrideAccess: false,
      user: user,
    })
    courses = coursesRes.docs
  } catch (e) {
    console.log(e)
  }

  let participations: Participation[] | null = []

  try {
    let participationsRes = await payload.find({
      collection: 'participation',
      where: {
        customer: {
          equals: user?.id,
        },
      },
      overrideAccess: false,
      user: user,
    })

    participations = participationsRes.docs
  } catch (e) {
    console.log(e)
  }

  return (
    <div className="flex flex-col mx-auto w-full max-w-4xl p-4 gap-4">
      <div className="text-xl">
        Welcome <span className="text-gray-400">{user?.email}</span>
      </div>

      {participations && participations.length > 0 && (
        <>
          <div className="text-sm text-teal-400">Your Courses</div>
          <div className="grid grid-cols-2 gap-4">
            <Suspense fallback={<div>Loading...</div>}>
              {participations.map((participation) => {
                return <ResumeButton key={participation.id} participation={participation} />
              })}
            </Suspense>
          </div>
        </>
      )}
      <div className="text-sm text-teal-400">All Courses</div>
      <div className="grid grid-cols-2 gap-4">
        <Suspense fallback={<div>Loading...</div>}>
          {courses.map((course) => {
            return (
              <Link
                href={`/dashboard/course/${course.id}`}
                key={course.id}
                className="flex flex-col cursor-pointer relative border border-gray-700 p-4 rounded-md hover:bg-gray-900"
              >
                <div className="relative w-full aspect-video">
                  <Image
                    alt={`${course.title} thumbnail`}
                    src={(course.images as Media)?.url || '/placeholder.jpg'}
                    fill={true}
                  />
                </div>
                <div className="mt-2 text-white">{course.title}</div>
              </Link>
            )
          })}
        </Suspense>
      </div>
    </div>
  )
}

export default page

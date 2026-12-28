import { BookUserIcon } from 'lucide-react'
import Title from './Title';

const Testimonial = () => {
    return (
        <div id='testimonials' className='flex flex-col items-center my-10 scroll-mt-12'>
            <div className="flex items-center gap-2 text-sm text-green-800 bg-green-400/10 border border-green-200 rounded-full px-6 py-1.5">
                <BookUserIcon className='size-4.5 stroke-green-600' />
                <span>Testimonials</span>
            </div>

            <Title
                title="From overlooked to shortlisted"
                description="Discover how professionals across industries use ProfileCV to stand out in crowded applicant pools and secure more interviews."
            />

        </div>
    )
}

export default Testimonial
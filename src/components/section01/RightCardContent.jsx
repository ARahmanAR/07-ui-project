import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
    return (
        <div className="absolute inset-0 flex h-full w-full flex-col justify-between p-4 sm:p-6 lg:p-8">
            <h2 className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-base font-semibold sm:h-12 sm:w-12 sm:text-xl">
                {props.id+1}
            </h2>
            <div>
                <p className="mb-4 text-base leading-snug text-white text-shadow-md sm:mb-8 sm:text-lg sm:leading-relaxed lg:mb-14 lg:text-xl">
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure
                    accusamus cupiditate voluptatibus mollitia alias tempora.
                </p>
                <div className="flex justify-between">
                    <button
                        style={{ backgroundColor: props.user.color || undefined }}
                        className="rounded-full bg-amber-500 px-4 py-2 text-sm font-medium text-white text-shadow-sm sm:px-6 lg:px-8"
                    >
                        {props.user.tag}
                    </button>
                    <button
                        aria-label="Go to next card"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white sm:h-10 sm:w-10"
                    >
                        <ArrowRight size={20} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
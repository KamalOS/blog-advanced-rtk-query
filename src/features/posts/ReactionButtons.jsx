import { useAddReactionMutation } from "./postsSlice"

const reactionEmoji = {
    thumbsUp: "👍",
    wow: "😲",
    heart: "♥",
    rocket: "🚀",
    coffee: "☕",
}

function ReactionButtons({ post }) {
    const [addReaction] = useAddReactionMutation()

    const reactionButtonss = Object.entries(reactionEmoji).map(
        ([name, emoji]) => {
            return (
                <button
                    key={name}
                    type="button"
                    className="reactionButton"
                    onClick={() => {
                        addReaction({
                            postId: post.id,
                            reactions: {
                                ...post.reactions,
                                [name]: post.reactions[name] + 1, // [name] is required (computed property names)
                            },
                        })
                    }}
                >
                    {emoji} {post.reactions[name]}
                </button>
            )
        }
    )

    return <div>{reactionButtonss}</div>
}

export default ReactionButtons

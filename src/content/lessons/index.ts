import { courseLessons } from './course'
import { withOrders } from './builders'
import { cssReferenceLessons } from './css-reference'
import { enhanceLessons } from './enhancements'
import { htmlReferenceLessons } from './html-reference'
import { javascriptReferenceLessons } from './javascript-reference'

export const lessonContent = withOrders(enhanceLessons([...courseLessons, ...htmlReferenceLessons, ...cssReferenceLessons, ...javascriptReferenceLessons]))

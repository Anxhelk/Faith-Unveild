import React from 'react'

const compendium = 'https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html'
const responses = 'https://stm.caedm.ca/hp_wordpress/wp-content/uploads/2016/01/Mass-Responses-Pamphlet.pdf'

const questions = [
  ['What is the Catechism?', 'It’s a guide to what Catholics believe and how we live. Its four parts follow the Creed, the sacraments, our choices and prayer. Start with a question you already have. The numbers here point to the shorter Compendium.', 'Introduction'],
  ['Who is the Trinity?', 'Christians believe in one God in three distinct persons, Father, Son and Holy Spirit. When you make the Sign of the Cross, you name all three in one short prayer.', '44–49'],
  ['Why did Jesus become human?', 'In Jesus, God came close enough to share our human life. Catholics believe Jesus is truly God and truly human. Through his life, death and resurrection, he reconciles us with God and opens the way to new life.', '85–89, 101, 131'],
  ['What is a sacrament?', 'A sacrament is a visible sign through which Christ gives us grace, a share in God’s life. In Baptism, for example, water is poured and the person is baptized in the name of the Trinity. The Church celebrates seven sacraments.', '224–225, 250–252'],
  ['What happens at the Eucharist?', 'Catholics believe that through the consecration, the bread and wine become the Body and Blood of Christ. Their appearance stays the same. This is why you see people kneel in adoration and hear them say Amen when receiving Communion.', '271–283'],
  ['How do I come back after doing wrong?', 'Begin by telling God the truth about what happened. Ask for mercy and decide how to change. In confession you tell a priest your sins, receive guidance and penance, and receive God’s forgiveness through absolution. You can ask the priest to guide you step by step.', '296–303'],
  ['Why ask Mary and the saints to pray?', 'Catholics ask the saints to pray for us much as we ask a friend to pray. The Hail Mary ends with that request. Worship belongs to God alone.', '198, 209, 443, 562–563'],
  ['How can I start praying?', 'Tell God what is happening in your own words. Leave a little silence. If you get distracted, gently return to one line of the Our Father. Jesus gave this prayer to his disciples when they wanted to learn how to pray.', '534, 574, 579']
]

const studies = [
  ['Making room for quiet', 'Mark 1:35–39', 'mark/1', 'Jesus leaves early to pray. His friends come looking for him. What does Jesus decide to do next?', 'Whose expectations shape your morning? Set aside one quiet minute before you answer the first request tomorrow.', 'Lord, help me hear your voice before I decide where to go.'],
  ['Who is my neighbour?', 'Luke 10:25–37', 'luke/10', 'List the actions the Samaritan takes. Which one costs him time? Which one requires someone else’s help?', 'Think of a person you often pass by. What practical help could you offer this week?', 'Jesus, slow me down enough to notice who needs me.'],
  ['Praying with creation', 'Psalm 148', 'psalms/148', 'Read the psalm aloud. Notice the change as the invitation to praise moves from the heavens to the earth. Who joins in at the end?', 'Choose one ordinary part of creation you saw today. Write a line of thanks for it.', 'Creator, teach me to care for what I praise you for.']
]

export const destinations = [
  ['mass', 'Going to Mass', 'Follow the prayers and responses'],
  ['catechism', 'Catechism', 'Explore Catholic beliefs in plain language'],
  ['study', 'Bible study', 'Read a passage and reflect on it'],
  ['resources', 'Resources', 'Find texts, guides and links']
]

export function StartHere() {
  return <section id="start">
    <h2>Where would you like to begin?</h2>
    <div className="paths">
      {destinations.map(([id, title, detail]) => (
        <a href={'/?guide=' + id} key={id}><strong>{title} →</strong>{detail}</a>
      ))}
    </div>
  </section>
}

export function BookTools() {
  return <div className="tools">
    <button onClick={() => window.print()}>Print this guide</button>
    <a href="/prayer-book/At-the-Hours-of-the-Day.pdf" download>Download prayer book (PDF)</a>
  </div>
}

function Mass() {
  return <>
    <p>At an English-language Roman Catholic Mass, you can follow along with the parish missal. Watch the people around you for when to sit, stand or kneel. It’s fine to listen while you learn.</p>
    <BookTools />
    <p><a href={responses}>Open the Diocese of Calgary response card (PDF)</a> for the full words the congregation says together, including the Creed and the Gloria.</p>
    <h2>As you arrive</h2>
    <p>Bring one intention to mind. You might pray quietly, “Jesus, I bring you this week and everyone on my heart.”</p>
    <h2>Gathering together</h2>
    <p>Make the Sign of the Cross with the priest. Answer the greeting with <b>“And with your spirit.”</b> During the penitential act we ask for mercy. One form uses <b>“Lord, have mercy”</b> and <b>“Christ, have mercy.”</b> The Gloria follows on many Sundays outside Advent and Lent.</p>
    <h2>Listening to Scripture</h2>
    <p>At the end of each reading before the Gospel, answer <b>“Thanks be to God.”</b> Repeat the response to the psalm. Stand for the Gospel if able. At its announcement say <b>“Glory to you, O Lord.”</b> At the end say <b>“Praise to you, Lord Jesus Christ.”</b></p>
    <p>After the homily, the congregation usually professes the Creed on Sundays. Listen for the response to the prayers of the faithful, which can vary by parish.</p>
    <h2>At the altar</h2>
    <p>Join in the Holy, Holy, Holy. During the Eucharistic Prayer, listen for the invitation to proclaim the mystery of faith. Follow the response in the missal and join in the great Amen at the end.</p>
    <h2>Communion and dismissal</h2>
    <p>Pray the <a href="/prayer-book/#father">Our Father</a> together. Pause after the request for deliverance from evil while the priest continues. The sign of peace and Lamb of God lead into Communion.</p>
    <p>If you’re unsure about receiving Communion, you can stay in your pew and pray, then ask the priest afterwards. If receiving, answer <b>“Amen.”</b> After the final blessing and dismissal, respond with <b>“Thanks be to God.”</b></p>
    <p><a href="https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass">Explore the Order of Mass</a></p>
  </>
}

function Study() {
  return <>
    <p>Pick one reading. Read it slowly twice, then work through the questions alone or with a friend. The final line of each study is a prayer you can use to close.</p>
    {studies.map(([title, passage, path, observe, apply, prayer]) => (
      <section key={path}>
        <h2>{title}</h2>
        <a href={'https://bible.usccb.org/bible/' + path}>Read {passage} ↗</a>
        <p>{observe}</p><p>{apply}</p><p><em>{prayer}</em></p>
      </section>
    ))}
    <BookTools />
  </>
}

function Catechism() {
  return <>
    <p>Choose a question for a short explanation. For the Church’s full teaching, follow the question numbers in the <a href={compendium}>Vatican Compendium</a>.</p>
    {questions.map(([title, answer, number]) => (
      <section key={title}><h2>{title}</h2><p>{answer}</p><small>Compendium · {number}</small></section>
    ))}
    <BookTools />
  </>
}

function Resources() {
  return <>
    <h2>For church</h2>
    <p><a href={responses}>Mass responses (PDF)</a> · A printable card from the Diocese of Calgary.</p>
    <p><a href="/?guide=mass">Going to Mass</a> · Follow the service from arrival to dismissal.</p>
    <h2>For prayer at home</h2>
    <p><a href="/prayer-book/">At the Hours of the Day</a> · Read online, print, or download the prayer book as a PDF or EPUB.</p>
    <p><a href="/prayer-book/#s3">How to pray the Rosary</a> · Follow all twenty mysteries.</p>
    <p><a href="/?view=deck">Card deck</a> · Draw a Bible promise or declaration.</p>
    <h2>For deeper study</h2>
    <p><a href={compendium}>Compendium of the Catechism</a> · The Vatican’s question-and-answer guide to the Catholic faith.</p>
    <p><a href="/?guide=study">Bible studies</a> · Guided readings from Mark, Luke and the Psalms.</p>
  </>
}

const guides = { mass: Mass, study: Study, catechism: Catechism, resources: Resources }

export default function Guide({ id }) {
  const Page = guides[id]
  return <article>
    <small>Faith Unveiled · A guide</small>
    <h1>{destinations.find(item => item[0] === id)[1]}</h1>
    <Page />
    <footer><a href="/#start">Explore another guide →</a></footer>
  </article>
}

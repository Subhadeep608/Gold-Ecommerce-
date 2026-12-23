import Container from "../../component/common/Container";
function Placeholder({title}) {
    return ( 
        <Container className=" py-24 text-center ">
            <h2 className="text-4xl font-semibold text-gold-700">{title}</h2>
            <p className="mt-3 text-ink/60">This page will be built in a later phase.</p>
        </Container>
     );
}

export default Placeholder;
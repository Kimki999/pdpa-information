import What_is_pdpa from "./data/what-is-pdpa"
import PersonalData from "./data/personalData"
import HeadData from "./data/HeadData"
import DataRights from "./data/dataRight"
import WhoIsUnderPDPA from "./data/whoIsUnderpdpa"
import DataControllerDuties from "./data/dataControllerDuties"
import UsableData from "./data/usableData"
import Misconceptions from "./data/misconceptions"
import ImplementationSteps from "./data/implementationSteps"
import PdpaPenalties from "./data/pdpaPenalties"
import ScrollReveal from "./scrollReveal";

export default function Body(){


    return(

        <>
            <ScrollReveal>
                <HeadData></HeadData>
            </ScrollReveal>

            <ScrollReveal>
                <What_is_pdpa></What_is_pdpa>
            </ScrollReveal>

            <ScrollReveal>
                <PersonalData></PersonalData>
            </ScrollReveal>

            <ScrollReveal>
                <DataRights></DataRights>
            </ScrollReveal>

            <ScrollReveal>
                <WhoIsUnderPDPA></WhoIsUnderPDPA>
            </ScrollReveal>

            <ScrollReveal>
                <DataControllerDuties></DataControllerDuties>
            </ScrollReveal>

            <ScrollReveal>
                <UsableData></UsableData>
            </ScrollReveal>

            <ScrollReveal>
                <Misconceptions></Misconceptions>
            </ScrollReveal>

            <ScrollReveal>
                <ImplementationSteps></ImplementationSteps>
            </ScrollReveal>

            <ScrollReveal>
                <PdpaPenalties></PdpaPenalties>
            </ScrollReveal>

        </>
    )
}
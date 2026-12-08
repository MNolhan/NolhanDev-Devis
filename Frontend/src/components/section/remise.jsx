import HeaderCard from "../ui/header_card";
import Input from "../ui/input";

export default function Remise() {
    return (
        <div className="container-2" id="remise">
            <div className="remise">
                <HeaderCard icon="6" title="Remise" />
                <div className="remise__form">
                    <Input label="Nombre" max={100} name="Nombre" type="number" placeholder="Ex. 10" />
                    <Input label="Type" name="Type" type="text" placeholder="Ex. %" />
                    <Input label="Raison" name="Raison" type="text" placeholder="Raison de la remise" />
                </div>
            </div>
        </div>
    )
}
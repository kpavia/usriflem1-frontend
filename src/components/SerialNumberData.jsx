function SerialNumberData({ data }) {

    let maker = data.maker;
    if (maker === 'SA') {
        maker = 'Springfield Armory';
    } else {
        maker = 'Winchester Repeating Arms';
    }

    return (
       <div className="row mt-4">
            <div className="col-md-3"></div>
            <div className="col-md-6">
                <div className="table-responsive">
                    <h3>Rifle Production Data</h3>
                    <table className="table">
                        <tbody>
                            <tr>
                                <td className="text-start">Maker:</td>
                                <td>{maker}</td>
                            </tr>
                            <tr>
                                <td className="text-start">Serial Number:</td>
                                <td>{data.sn}</td>
                            </tr>
                            <tr>
                                <td className="text-start">Month:</td>
                                <td>{data.month}</td>
                            </tr>
                            <tr>
                                <td className="text-start">Year:</td>
                                <td>{data.year}</td>
                            </tr>
                            <tr>
                                <td className="text-start">Stock:</td>
                                <td>{data.stock.cartouche}</td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Op Rods:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.op_rods.map((op_rod) => (
                                            <li key={op_rod.drawing_number}>{op_rod.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Bolts:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.bolts.map((bolt) => (
                                            <li key={bolt.drawing_number}>{bolt.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Bullet Guides:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.bullet_guides.map((bullet_guide) => (
                                            <li key={bullet_guide.drawing_number}>{bullet_guide.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Trigger Housings:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.trigger_housings.map((trigger_housing) => (
                                            <li key={trigger_housing.drawing_number}>{trigger_housing.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Trigger Guards:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.trigger_guards.map((trigger_guard) => (
                                            <li key={trigger_guard.drawing_number}>{trigger_guard.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Triggers:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.triggers.map((trigger) => (
                                            <li key={trigger.drawing_number}>{trigger.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Safeties:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.safeties.map((safety) => (
                                            <li key={safety.drawing_number}>{safety.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Hammers:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.hammers.map((hammer) => (
                                            <li key={hammer.drawing_number}>{hammer.drawing_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td className="text-start">
                                    Possible Followers:
                                </td>
                                <td>
                                    <ul className="list-unstyled mb-0">
                                        {data.followers.map((follower) => (
                                            <li key={follower.revision_number}>{follower.revision_number}</li>
                                        ))}
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="col-md-3"></div>
       </div>
    )
}
export default SerialNumberData;